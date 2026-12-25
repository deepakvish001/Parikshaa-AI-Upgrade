## Samasya

**Har house aur event ke totals kaise rakhein, aur bina kuch badle kaise padhein?**

```text
Input         Output
3 2           blue: jump=8
red race 10   red: race=7
blue jump 8   7
red race -3   8
red race      blue: jump=8
blue jump     red: race=7
```

Red ki race mein do entries hain, 10 aur -3, jo 7 banti hain. Blue ke jump mein 8 ki ek entry hai. Board sawaalon se pehle aur baad mein ek jaisa hai.

## Samasya samjho

- Same house aur event ki entries jud jaati hain.
- Penalty negative number hai, aur zero total bhi board par rehta hai.
- Anjaan cheez ka sawaal 0 jawab deta hai aur kuch nahi jodta.

> **Note:** board do baar print hota hai, isliye sawaal se judi koi bhi cheez dikh jaati hai.

## Hal tak pahuncho

### Example 1: do house aur ek penalty

`gold chess 4`, `teal chess 6`, `gold chess -4` lo. Gold naya hai, to use apna khali counter milta hai aur chess 4 banta hai. Teal ko alag counter milta hai jisme chess 6 hai. Penalty gold ka chess 0 kar deti hai, aur wo khaana rehta hai. `teal run` poochne par 0 aur `pink chess` poochne par 0 milta hai; na `run` aur na `pink` board par aana chahiye.

**Kyun ye example?** isme ek zero total hai jo maujood hai aur ek zero jawab aisi cheez ka jo hai hi nahi.

### Brute force

Board ke har khaane aur har sawaal ke liye saari matching entries dobara jodo. Ye entries guna khaane hai, 10000 entries aur 2000 khaanon ke liye bahut zyada.

### Optimal

Bahar wale `defaultdict` ko aisa function do jo naya `defaultdict(int)` de, taaki pehli entry par bhi `board[house][event] += points` chale. Har baar nayi andar wali dictionary banni chahiye, ek shared object nahi. Padhne ke liye do baar `get` lagao: `board.get(house, {}).get(event, 0)`.

## Code likho

Input padho, `build_board, points_of` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q) hai aur extra space O(h * e) hai.

Aam galti: `board[house][event]` return karna, jo sirf poochne se house aur event bana deta hai.

**Nested default likhne ke liye hain; padhne ke liye `get` use karo.**
