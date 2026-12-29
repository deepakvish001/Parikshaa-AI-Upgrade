## Samasya

**Aisa board banao jis par har mohra, wo bhi jo tumne nahi dekha, apni chaalein khud bataye.**

```text
Input            Output
7                yes
board 3 4        yes
cart red 2 1 1   1:2 1:3 2:1 3:1
frog blue 1 3    1:1 3:3
moves 1 1        yes
moves 1 3        red
move 1 1 1 3
at 1 3
```

Cart ko chaar cells milte hain aur frog ko do. Board cart ki chaal maanta hai kyunki cart ne khud 1:3 bataya tha, aur wahan ka frog hat jaata hai.

## Samasya samjho

- Jagah board ki hai. Mohra nahi jaanta wo kahan khada hai; har call mein use bataya jaata hai.
- `canLand` wo ek niyam hai jo sab mohron ka saanjha hai, isliye wo board mein rehta hai.
- Kitni door, kis disha mein aur kiske upar se: ye mohre ka hai.

> **Note:** Yahan do objects ek doosre se poochte hain. Board chaalein poochta hai, mohra cells ka haal, aur dono chhote methods se.

## Hal tak pahuncho

### Example 1: ek row mein frog aur cart

5 cells ki row mein reach 4 wala red cart 1 par hai aur red frog 2 par. Cart is row mein kahin nahi ja sakta. Frog 2 se 4 par koodta hai. Ab cart se phir poocho to wo 2 ya 3 par ja sakta hai, par 4 par nahi.

**Kyun ye example?** Board badalne ke baad wahi mohra doosra jawab deta hai, isliye chaalein sambhal kar nahi rakh sakte.

### Brute force

Board mein `moves` likho jisme cart, frog waghairah ka `if` ho, aur wahi niyam `move` mein doosri baar likho. Do copies alag hone lagti hain, aur program ka sparrow hamesha khada rehta hai.

### Optimal

`Board.moves` mohra dhoondta hai, sawaal aage badhata hai aur sort karta hai. `Board.move` sirf `moves` se poochta hai, isliye kya allowed hai iska sach ek hi jagah hai. Cart aur frog apne kadam chalte hain aur `canLand` aur `at` call karte hain. Board poora ho gaya: naye mohre ke liye usme ek line bhi nahi chahiye.

```text
        «interface»
           Piece <--------------- Board
          side()          0..*    put, at, canLand
  moves(board, row, col)          moves(row, col)
      ^     ^     ^               move(row, col, toRow, toCol)
      |     |     |
    Cart  Frog  Sparrow (the program's)

  Board.moves asks the piece; the piece asks board.canLand and board.at
```

## Code likho

Ek `Board` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k log k) for the k moves of a piece hai aur extra space O(rows · cols) hai.

Aam galti: `move` mein sirf ye dekhna ki target khaali hai. Tab chaalon ki list to sahi hai, phir bhi cart poore board ke paar ud jaata hai.

**Board ko jagah pata ho aur mohron ko raasta.**
