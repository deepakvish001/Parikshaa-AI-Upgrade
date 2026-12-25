## Samasya

**Train ko dobara banaye bina order wapas kaise lo aur dohrao?**

```text
Input   Output
6       yes 2 4 7
1 4     yes 2 7 4
1 7     1 7 7
3
4
5
2
```

Coaches 4 aur 7 judte hain aur ghoom kar `7 4` ban jaate hain. Undo `4 7` lautata hai, redo phir ghumata hai, aur uncouple rear coach 4 hata deta hai.

## Samasya samjho

- Sirf safal orders yaad rakhe jaate hain.
- Naya safal order redo history khali karta hai; refuse hua order use chhoota bhi nahi.

> **Note:** har order ek naye object ki tarah aata hai, to wo apni yaad khud rakh sakta hai.

## Hal tak pahuncho

### Example 1: wapas liya hua uncouple

2 jodo, 9 jodo, phir uncouple. `Uncouple` object 9 yaad rakhta hai aur done stack par jaata hai. Undo use nikalta hai, 9 ko rear mein wapas rakhta hai aur object redo stack par daalta hai. Ab 5 jodo: train `2 9 5` hai aur redo stack khali ho jaata hai, to redo `no` kehta hai.

**Kyun ye example?** isme command ke andar ki yaad aur redo history ka ant dono dikhte hain.

### Brute force

Orders ko list mein rakho aur har undo ke baad sab dobara chalao. 50000 orders aur 50000 undos par ye ek arab se zyada steps hain.

### Optimal

Har command apna ulta jaanta hai: couple ko rear se hata do, hataya coach yaad rakh kar wapas lagao, aur rotation ko ulta ghumao. Controller do stacks rakhta hai. `run` safal command push karke redo stack saaf karta hai; `undo` `revert` ke baad upar wala command doosre stack mein daalta hai; `redo` `apply` ke baad use wapas laata hai. Har step constant time leta hai.

## Code likho

Ek `Controller` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: naya order safal hoga ya nahi jaane bina redo stack saaf kar dena.

**Jo action ek object hai, wo khud ko undo karna yaad rakh sakta hai.**
