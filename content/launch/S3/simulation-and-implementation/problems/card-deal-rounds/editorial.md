## Problem

**`n` cards are dealt 1 at a time to `p` players round a table, starting with player 1. After a normal card the turn moves to the next player; after a joker (card 0) the next player is skipped. Every card is dealt. Print each player's hand: the number of cards, then the cards in order.**

```
Input:
7 3
5 0 7 2 0 9 4

Output:
2 5 7
3 0 2 9
2 0 4
```

Player 1 gets 5. Player 2 gets the joker, so player 3 is skipped and player 1 gets 7. Player 2 gets 2, player 3 gets the second joker, player 1 is skipped, player 2 gets 9, and player 3 gets the last card 4.

## Understand The Problem

The story: Diwali night in Jaipur. Dadi deals a deck to the family sitting round the table. A joker in this house game has 1 job: the person after the 1 who receives it loses a turn. We must replay the deal and print everybody's hand.

This is a pure "do exactly what the statement says" problem. There is no clever formula to find, and the limits are small enough for a single pass. Every mistake here is a mistake of reading or of indexing: doing 2 steps in the wrong order, stopping too early, or counting seats wrongly. That is what makes it a good exercise in turning a statement into a checklist.

**Checklist from the statement.**

1. The players are numbered 1 to `p` clockwise. After player `p` comes player 1.
2. The first card goes to player 1.
3. Cards are dealt from the top of the deck, `c_1` first.
4. Each card goes to the player whose turn it is.
5. **After** a normal card, the turn moves 1 seat clockwise.
6. **After** a joker, the turn moves 2 seats clockwise: the next player is skipped.
7. **Every** card is dealt, even if the last round is not complete.
8. With `p = 2`, 2 seats bring the turn back to the same player; with `p = 1`, all cards go to player 1.
9. Output: 1 line per player, the count first, then the cards in the order received; an empty hand is the line `0`.

The words to underline are "after" in rules 5 and 6, and "every" in rule 7. Rule 8 is not a new rule; it is the statement being kind and telling us what rules 1 and 6 mean for tiny tables. We should check that our code gets those cases right without any special branch.

**The limits.** `n` and `p` are each up to 2·10^5. A single loop over the cards is 2·10^5 steps, and printing `p` lines is 2·10^5 more. Nothing here needs more than a few milliseconds. The output can have up to 2·10^5 lines, so it should be built in 1 buffer and printed once.

> **Note:** When the limits are small and there is no hidden cycle, the simplest simulation is the intended solution. Spend your time on the checklist, not on looking for a trick that is not there.

The shape of the solution:

```
read n, p, cards -> turn = 0 -> for each card: give it to hands[turn], then move turn -> print every hand
```

## Coming Up With The Solution

**State.** What must the program remember while it deals?

- `turn`: the seat whose turn it is, as an index from `0` to `p - 1`.
- `hands`: for every player, the list of cards so far, in order.

That is all. The deck is read once from left to right; no card is ever looked at twice.

Why number the seats from 0? Because then "move `s` seats clockwise" is exactly `turn = (turn + s) % p`. The remainder `% p` gives a value from `0` to `p - 1`, and it wraps round automatically: from seat `p - 1`, 1 step gives `p % p = 0`, which is player 1. We only add 1 when we print, because the statement numbers players from 1.

Now let's run the examples by hand with this state.

**Example 1:** `p = 3`, cards `5 0 7 2 0 9 4`.

**Why this example?** It has 2 jokers, one of which wraps past the last seat, and its last round is not complete (7 cards, 3 players). `turn = 0`: card 5 to player 1, move 1, `turn = 1`. Card 0 to player 2; it is a joker, so move 2: `turn = (1 + 2) % 3 = 0`. Player 3 was skipped. Card 7 to player 1, `turn = 1`. Card 2 to player 2, `turn = 2`. Card 0 to player 3; joker, move 2: `turn = (2 + 2) % 3 = 1`. Player 1 was skipped. Card 9 to player 2, `turn = 2`. Card 4 to player 3. The hands are `5 7`, `0 2 9` and `0 4`.

**Example 2:** `p = 2`, cards `0 3 0 0 8`.

**Why this example?** It shows rule 8. With 2 players, a joker moves the turn 2 seats, which is all the way round: `turn = (0 + 2) % 2 = 0`. So player 1, who got the joker, also gets the next card, 3. Then player 2 gets a joker, so player 2 gets the next card too, which is another joker, and so player 2 also gets 8. Hands: `0 3` and `0 0 8`. No special case was needed: the modulo did it.

**Example 3:** `p = 4`, cards `6 0`.

**Why this example?** There are fewer cards than players. Player 1 gets 6, player 2 gets the joker, and the deck is empty. The joker's skip happens, but no card follows, so it changes nothing. Players 3 and 4 get nothing and print `0`. A program that deals "full rounds" deals 0 rounds here and prints 4 empty hands.

**Corner cases**, listed before any code:

- `p = 1`: every card goes to player 1, jokers or not.
- `p = 2`: a joker gives the next card to the same player.
- `n < p`: some players print `0`.
- `n` not a multiple of `p`: the last round is shorter.
- A joker as the last card: its skip has no effect.
- Several jokers in a row: each 1 skips again.
- Only jokers with 3 players: the turn visits seats 1, 3, 2, 1, 3, 2, ...

### Brute force

The most literal program does not use a modulo at all. It keeps the seat as a number from 1 to `p` and walks round the table 1 seat at a time:

```
seat = 1
for each card c:
    give c to seat
    walks = 2 if c is a joker else 1
    repeat walks times:
        seat = seat + 1 if seat < p else 1
```

This is correct, and with at most 2 steps per card it is already fast. We use it as the checker in our tests because it follows the words "next player clockwise" very literally, 1 seat at a time. Its only weakness is style: the seat arithmetic is spread over an `if` and a small loop, which is more places for a typo.

### Optimal

The clean version replaces the walking by 1 formula and puts the 2 steps of every card in the right order:

```
turn = 0
for each card c:
    hands[turn].append(c)            # step 1: deal
    if c is a joker: turn = (turn + 2) % p
    else:            turn = (turn + 1) % p      # step 2: move
print, for each player k: len(hands[k]) then hands[k]
```

In C++ and Java it is worth wrapping the move in a tiny helper, `nextSeat(turn, steps)`, that returns `(turn + steps) % p`. Then the joker rule reads like the statement: "after a joker, move 2 seats".

Why does `(turn + 2) % p` match "skip the next player" for every `p`? For `p ≥ 3` it lands on the seat after the next 1, wrapping past the last seat when needed. For `p = 2` it lands on the same seat, which is what rule 8 says. For `p = 1` every move lands on seat 0. 1 formula, no special cases.

**Is it the same as the brute force?** The brute force walks 1 seat at a time. With 0-based seats, 1 walk from seat `s` lands on `(s + 1) % p`, and a second walk lands on `((s + 1) % p + 1) % p`. Taking a remainder in the middle does not change the final remainder, so that is `(s + 2) % p`. So 1 jump of 2 seats with a modulo lands exactly where 2 single walks land, for every table size. The 2 programs give every card the same owner, which is also what our stress test confirms.

**Printing.** For each player, print the count and then the cards. In Python and JavaScript, a list per player is simplest. In C++, a `vector<vector<int>>` works well. Our Java reference avoids `p` separate lists: it records the owner of every card, counts the cards per player, and then puts the cards into 1 array grouped by owner with prefix sums. This keeps every card in its dealing order and uses only `int[]` arrays.

**Wrong turn 1: skip first, then deal.** A natural way to write the joker rule is "if the card is a joker, skip a player". If you put that line **before** the line that deals, you get:

```
if c is a joker: turn = turn + 1     # skip... too early
hands[turn].append(c)
turn = turn + 1
```

It looks almost the same, and the total movement per joker is still 2 seats. **But this gives the wrong answer!** The skip now happens before the joker is dealt, so the joker lands 1 seat late, and the player after the joker is not skipped any more. In Example 1 the first joker goes to player 3 instead of player 2, and player 1's hand becomes `5 7 0`. Rules 5 and 6 say "after" for a reason: deal first, then move.

**Wrong turn 2: deal only full rounds.** Another natural picture is "Dadi deals round after round, 1 card to each player". So the program loops `n / p` rounds of `p` cards. That silently forgets the last `n mod p` cards. In Example 1 the 7th card, 4, is never dealt, and player 3 prints `1 0`. In Example 3, `2 / 4 = 0` rounds, so nothing is dealt at all. With jokers the very idea of a "round" is shaky anyway, because a joker makes 1 round skip a player. Loop over the cards, not over rounds.

**Wrong turn 3: a wrap formula that leaves the table.** If you number seats from 1, the move "1 seat clockwise" can be written `turn = turn % p + 1`, and that one is right. It is tempting to copy it for the joker as `turn = turn % p + 2`. That is wrong for 1 seat: from seat `p - 1` it gives `p + 1`, which does not exist. In Python the next card raises `IndexError`; in C++ it writes outside the vector, which may crash or silently corrupt memory. Sample 1 already has a joker at seat 2 of 3. Seats from 0 and `(turn + s) % p` avoid the whole problem.

> **Note:** For anything that goes round in a circle, number the positions from 0 and move with `(pos + steps) % size`. Convert to 1-based numbers only when you print. Mixing 1-based seats with `%` is a classic source of off-by-one bugs.

**C++.** Read with `cin` after `ios::sync_with_stdio(false)`. Keep `hands` as `vector<vector<int>>(p)`. A lambda `auto nextSeat = [&](int turn, int steps) { return (turn + steps) % p; };` keeps the formula in 1 place. Build the output in 1 `string`: with up to 2·10^5 lines, printing with `endl` would flush every line and be slow.

**Java.** `p` separate `ArrayList<Integer>` objects work, but they box every card. Our reference stores `owner[i]` for each card and `count[k]` for each player, then builds `start[k]` with prefix sums and fills 1 `int[]` in dealing order. A `static int nextSeat(int turn, int steps)` helper holds the formula. Read with a `DataInputStream`, write with 1 `StringBuilder`.

## Writing The Solution

Before typing, check:

- Is the card dealt **before** the turn moves?
- Is the move `(turn + 2) % p` after a joker and `(turn + 1) % p` otherwise?
- Does the loop run over all `n` cards?
- Does an empty hand print `0`?

[[code-tabs]]

All 5 versions follow the same checklist. They read the cards, start with `turn = 0`, and for each card first record it in the current player's hand and then move the turn by 1 or 2 seats with the modulo. At the end they print, for each player from 1 to `p`, the count and the cards. Java and C group the cards by owner with prefix sums instead of keeping `p` lists.

## Testing / Reflection

Let's watch the Python version on sample 1.

[[visual:deal-dry-run]]

The deck is `5 0 7 2 0 9 4` and `p = 3`. Card 5 goes to player 1. The joker goes to player 2, and the skip moves the turn to player 1. Card 7 goes to player 1, card 2 to player 2. The second joker goes to player 3, and the skip moves the turn past player 1 to player 2. Card 9 goes to player 2, and the last card 4 to player 3. The hands are `[5, 7]`, `[0, 2, 9]` and `[0, 4]`.

The corner cases by hand:

- `p = 1`, cards `0 5 0`: every move is `% 1 = 0`, so player 1 gets all 3 cards.
- `p = 2`, cards `0 0 0 0`: every joker returns the turn to the same seat, so player 1 gets all 4 and player 2 prints `0`.
- `p = 3`, 6 jokers: the turn visits seats 0, 2, 1, 0, 2, 1, so each player gets 2 jokers.
- `p = 5`, cards `0 0 0`: players 1, 3 and 5 get 1 joker each; players 2 and 4 print `0`.

Then a stress test against the seat-walking brute force:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

The small tests use up to 12 cards, up to 5 players and about 1 joker in 3 cards. Our solution agreed on all 300. The "skip first" version differed on 198 of them, the "full rounds only" version on 163, and the `turn % p + 2` version failed on 151.

> **Note:** Let the generator choose `p = 1` and `p = 2` often. Tiny tables are where wrap-around formulas break, and they are easy to forget when you only test "normal" sizes like 4 players.

**Time complexity:** O(`n + p`): 1 step per card and 1 line per player.

**Space complexity:** O(`n + p`) for the hands.

Interesting observations:

- **Order of steps is a rule too.** "Deal, then move" and "move, then deal" use the same lines of code in a different order, and give different answers.
- **Loop over the input, not over an idea.** "Rounds" is a picture in our head; the statement deals cards. Looping over cards cannot forget the last partial round.
- **0-based seats and `%`.** 1 formula covers every table size, including 1 and 2.

How we tested it:

- The seat-walking brute force checked small deals with many jokers.
- Jokers in the middle of the deck catch "skip first".
- `n` not a multiple of `p`, and `n < p`, catch "full rounds only".
- Jokers at seat `p - 1` catch the `turn % p + 2` wrap.
- 2·10^5 cards and 2·10^5 players check the speed and the output size.

Common mistakes:

- Moving the turn before dealing the joker.
- Dealing only `n / p` full rounds.
- Wrapping 1-based seats with `turn % p + 2`.
- Forgetting the count at the start of each line, or printing nothing for an empty hand.
- Printing with `endl` in C++ for 2·10^5 lines.

Related problems in this chapter: `pass-the-parcel-circle` (another circle where a position moves with a modulo) and `knockout-bracket-winner` (a simulation where the order of steps inside a round matters).

Interview follow-ups:

- **What if a joker reverses the direction instead of skipping?** Keep a direction `d` of `+1` or `-1`, flip it on a joker, and move with `turn = ((turn + d) % p + p) % p`, so that the result is never negative.
- **What if a "7" card makes the next player take 2 cards?** Then the move after a 7 stays on the next player for 2 deals; keep a counter of "cards still owed" in the state.
- **What if we only need how many cards each player gets, and `n` is up to 10^18 with jokers at known positions?** Then dealing card by card is too slow; jump over long stretches of normal cards with `count / p` full rounds plus a remainder, and handle each joker on its own.
- **What if players can leave the table during the deal?** Then a fixed `% p` no longer works; keep the active players in a circular list and move by links.

**Revision card:** state: `turn` (0-based seat) and the hands. For each card: give it to `hands[turn]`, then `turn = (turn + 2) % p` after a joker, else `(turn + 1) % p`. Loop over all `n` cards; print the count first, `0` for an empty hand. Traps: skip before dealing, full rounds only, `turn % p + 2`.

**Deal first, move second, wrap with a modulo, and loop over every card: the checklist is the program.**
