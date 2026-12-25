## Samasya

**Bundles khulte aur bandhte hain; numbered patton ki jagah batao.**

```text
Input     Output
6 11      2
1 4       4
3 5       3
2 2 5 0   6
3 1       3
4 4 2     2
1 6       3
2 4 6 1
3 4
4 6 5
3 1
4 1 4
```

Ulta kiya bundle doosre ke neeche jaata hai, to uska purana upar wala patta sabse neeche aa jaata hai.

## Samasya samjho

- Commands patton ka naam lete hain, to har patta seedhe milna chahiye.
- Kholna patte ke upar se kaatta hai; patta neeche wale hisse ke saath jaata hai.
- Bandhna pehle bundle ko doosre ke neeche rakhta hai.

> **Note:** `x` aur `y` ek bundle me hon to kind `2` kuch nahi karta, ulatna bhi nahi.

## Hal tak pahuncho

### Example 1: jagah ke liye chadhna

Bundle 7 2 9 4 ko aisa tree lo: root 9, uska left child 2, 2 ka left child 7, aur 9 ka right child 4. Patta 4 ke liye: left subtree khaali hai, to 1 se shuru. Wo 9 ka right child hai, jiske left subtree me 2 patte hain, to 2 + 1 jodo. Jagah 4 hai.

**Kyun ye example?** Chadhte waqt kuch tabhi judta hai jab hum right child se upar aate hain.

### Brute force

Lists me patta dhoondo aur hisse copy karo. Har command 60000 steps le sakta hai, kul karib 10^9.

### Optimal

Har patta ek sthayi treap node hai aur har bundle ek treap. Parent links rakho, jo children set hote hi update hon, aur har naye root ka parent saaf karo. Patte se root tak jaakar raasta yaad rakho. Reversal marks root se neeche push karo, kyunki upar pada mark left aur right ko purana rakhta hai. Phir chadho: left subtree size plus ek se shuru karo, aur jab right child se aao to parent ka left size plus ek jodo. Kholna us jagah par split hai; bandhna ek mark aur ek merge.

## Code likho

Input padho, `bundlePlaces` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:which-bundle-leaf-is-in-now-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: raaste ke marks push kiye bina chadhna.

**Parent links se treap "is jagah par kya hai" ke saath "ye element kahan hai" bhi bata deta hai.**
