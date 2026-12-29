## Samasya

**Pieces apne niyam se chalein, par aise kabhi nahi ki chalne wale ka king attack mein aa jaaye.**

```text
Input                  Output
8                      placed
new 4                  placed
place king white 0 0   king-open
place rook black 3 1   1.0
move white 0 0 0 1     safe
moves 0 0              moved
state white            check
move black 3 1 3 0
state white
```

3.1 par khada rook poore column 1 par nazar rakhta hai. Isliye king ke paas ek hi square bachta hai, 1.0. Rook column 0 mein jaata hai to king check mein hai.

## Samasya samjho

- `reaches` sirf chaal ke aakaar aur beech ke squares ka jawab deta hai.
- Kaun kahan khada hai ye board jaanta hai, isliye side, king aur suraksha wahi dekhta hai.
- `movesFrom`, `state` aur `move` ka jawab ek jaisa hona chahiye, isliye teeno wahi do jaanch istemal karte hain.

> **Note:** Jo piece khud chal nahi sakta wo bhi attack karta hai: `underAttack` `reaches` se poochta hai, `move` se nahi.

## Hal tak pahuncho

### Example 1: rook jo apne king ko bachata hai

White ka king 0.0 par aur rook 0.1 par hai; black rook 0.3 par. White rook ko 1.1 par aazmao: row 0 khul gayi aur black rook king tak pahunchta hai. Use wapas rakho aur `king-open` do. 0.2 par wo ab bhi bachata hai, isliye wo chaal theek hai.

**Kyun ye example?** King hila bhi nahi, phir bhi chaal mana hui.

### Brute force

Har kism ke niyam `Board` ke andar likho, ek baar chalne ke liye aur ek baar attack ke liye. Dono copies alag hone lagti hain, aur program ka `Scout` kisi mein nahi hai.

### Optimal

Har piece ke paas ek chhota niyam hai. `Board` usi se chaal bhi nikalta hai aur attack bhi. `opensKing` piece ko khiskata hai, poochta hai aur wapas karta hai, isliye rook aur bishop `isEmpty` se badla hua board dekhte hain. Nayi kism ke liye `Board` nahi badalta.

```text
   «interface» Squares                    Piece (side, isKing)
   isEmpty(row, col) <- - - asks - - -  reaches(squares, ...)
          ^                               ^    ^    ^     ^
          |                               |    |    |     |
        Board ------------ 0..* ------> King Rook Bishop Knight
   place, move,                                 and Scout
   movesFrom, state                             (the program's)
```

## Code likho

Ek `Board` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(p · size) to test one move, p pieces on the board hai aur extra space O(p) hai.

Aam galti: King ke naye square ko tab jaanchna jab wo purane par hi khada hai. Tab rook ki line par wo apne hi peeche chhup jaata hai. Doosri aam galti: chalne wale ko wapas rakhna aur hataya hua piece kho dena.

**Badlav aazmao, nateeja dekho, aur aazmane ka koi nishaan mat chhodo.**
