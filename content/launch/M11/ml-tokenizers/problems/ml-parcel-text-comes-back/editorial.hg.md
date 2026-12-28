## Samasya

**Dono functions theek karo taaki har label apni ids se bilkul waisa hi wapas aaye.**

```text
Input                         Output
1                             9 0 1 1 227 167 157 227 167 193
3                             7 82 97 109 32 32 2330 2366
3 82 97 109
1 32
2 106 105
7 82 97 109 32 32 2330 2366
```

`Ram` list mein hai, har blank list mein hai, aur do Hindi letters nahi hain, isliye unki 6 byte ids banti hain. Wapsi mein wo phir jud jaate hain.

## Samasya samjho

- Blank bhi baaki chunks jaisa ek chunk hai. Do blanks se do ids, ya do byte ids.
- Sirf poora chunk gina jaata hai: `Ramu` mein word `Ram` nahi maana jaata.
- Bytes ki ids words ke baad shuru hoti hain, `v` se.

> **Note:** Asli tokenizers ki jaanch aise hi hoti hai: kai scripts ka text ids mein badlo, wapas lao aur milao. Ek letter bhi alag ho to in ids par train hua model asli text kabhi dekhta hi nahi.

## Hal tak pahuncho

### Example 1: gift ka label

List mein sirf `To` hai, isliye `v` 1 hai, aur label `To é` hai. `To` ki id 0. Blank byte 32 hai, id 33. Letter `é` ke bytes 195 aur 169 hain, ids 196 aur 170. Wapsi mein bytes 84, 111, 32, 195, 169 se wahi chaar letters milte hain.

**Kyun ye example?** Isme ek list wala word, ek blank jo list mein nahi, aur do bytes ka ek letter hai: har galti ke liye ek cheez.

### Brute force

Letter by letter chalo, har chunk ko saare words se milao aur UTF-8 ka hisaab haath se karo. Sahi hai, par 1000 words par har chunk 1000 comparisons leta hai.

### Optimal

Galtiyan teen hain. Bina argument ka `split()` saath lage blanks phenk deta hai, isliye aise pattern se kaato jo har blank rakhe. `ord(ch) % 256` bade code point ka sirf ek hissa rakhta hai, isliye asli UTF-8 bytes lo. Bytes ko ek-ek karke text banane se 2 se 4 bytes wale letters toot jaate hain, isliye pehle sab jodo aur ek baar decode karo.

## Code likho

Input padho, `to_ids` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + letters in the words) hai aur extra space O(n) hai.

Aam galti: Sirf wapsi wala function theek karna. Ids mein blank pehle hi kho gaya ho to baad mein koi use nahi la sakta.

**Jo ids mein nahi hai, use koi decoder wapas nahi de sakta.**
