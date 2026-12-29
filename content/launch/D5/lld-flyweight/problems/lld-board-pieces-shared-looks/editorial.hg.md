## Samasya

**Pieces ko painted looks share karne do, par har ek akela chale aur akela badle.**

```text
Input                   Output
9                       yes
place g1 guard red 1    yes
place g2 guard red 2    yes
same g1 g2              blocked
move g1 2               yes
place r1 rider blue 3   took r1
move g2 3               red-guard@3
show g2                 -
show r1                 red-guard blue-rider
painted
```

g1 aur g2 ke paas ek hi look hai, isliye wo ek baar paint hua. Square unke apne hain: g2 3 par ja sakta hai jabki g1 1 par rehta hai.

## Samasya samjho

- Kind aur colour saare red guards ke liye wahi hain. Square nahi, isliye wo look ke andar kabhi nahi jaata.
- Shared object ko jaisa hai waisa rehna hai. Koi aur bhi use dekh raha hai.
- Do pieces ek side ke hain ya nahi, ye colour ka sawaal hai, object ka nahi.

> **Note:** Ye flyweight hai, ek niyam ke saath: jo share hota hai wo sirf padha jaata hai.

## Hal tak pahuncho

### Example 1: nau squares par ek chhota match

Teen blue riders 7, 8 aur 9 par rakho aur 8 wale ko king mein promote karo. Book ke paas blue rider tha aur blue king paint hota hai. 8 wala piece ab king ko point karta hai, baaki do abhi bhi rider ko. Do paintings, teen pieces.

**Kyun ye example?** Ye dikhata hai ki ek piece ko badalna matlab ek reference badalna.

### Brute force

Har piece ke liye ek look paint karo. Tab look mein likhne se kisi ka nuksaan nahi, par artist har guard ke liye wahi picture paint karta hai.

### Optimal

Artist se sirf `LookBook` baat karti hai aur har jodi ka ek look rakhti hai. `Piece` ke paas square aur reference hai. `promote` book se naye kind aur purane colour ka look maangta hai aur reference badal deta hai. Saare checks book se poochhne se pehle hote hain, isliye mana hui call ka koi kharcha nahi.

```text
 Board -----------------------> LookBook ------> «interface» Artist
 place, move, promote,          look(kind,       paint(kind, colour)
 at, lookOf                          colour)
   | 0..* by id                   | one for each pair
   v                              v
 Piece ------------------------> Look
 square (its own)                kind, colour (never change)
                                 draw(square)
```

## Code likho

Ek `Board` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a call hai aur extra space O(n) small pieces and O(k) looks for k pairs hai.

Aam galti: Shared look mein naya kind likh dena. Board par ek guard ho to sahi lagta hai; do hon to dono king ban jaate hain, aur phir jo bhi guard maange use book king de deti hai.

**Jo shared hai use kabhi edit mat karo: kisi aur cheez ko point karo.**
