## Samasya

**Badhte-ghatte register ke saare editions rakho aur line ranges me k-th smallest number batao.**

```text
Input       Output
9           5
1 0 5       9
1 1 3       3
1 2 8       9
2 3 2
1 4 9
3 3 1 3 2
3 5 1 2 2
3 3 2 3 1
3 5 2 2 1
```

Edition 5 edition 4 se bana, jisme do lines kat chuki thi, to wo 5 9 padhta hai.

## Samasya samjho

- Editions ko number sirf kind 1 aur 2 orders par milta hai.
- `v` koi bhi purana edition ho sakta hai, to shakhayein banti hain.
- `k` barabar numbers ko alag-alag ginta hai.

> **Note:** Lines ka ek array kaam nahi karta, kyunki purane edition par likhna nayi shakha ko mitana nahi chahiye.

## Hal tak pahuncho

### Example 1: kaato aur phir badhao

6 likho, phir 2, to edition 2 hai 6 2. Ek line kaato to edition 3 hai 6, aur 9 likho to 6 9. Edition 2 ab bhi 6 2 hai, to uska doosra sabse chhota 6 hai, jabki edition 4 me 9.

**Kyun ye example?** Do shakhayein pehli line share karti hain aur uske baad alag hain.

### Brute force

Har sawaal par parent links par chalo aur tukda sort karo. 15000 lines ke register par 15000 sawaal matlab sort se pehle 200 million se zyada steps.

### Optimal

Har likhi line ka ek tree node banao, jiska parent pichhli line hai. Edition bas ek node hai, aur s lines kaatna s kadam upar wale ancestor par jaana hai. Har node apne raaste ke numbers ka persistent count tree rakhta hai, jo parent ke tree se ek naya raasta jod kar banta hai. Lines i..j depth j wale ancestor ka tree minus depth i-1 wale ka tree hain. Binary lifting unhe dhoondta hai, aur farq par usual descent k-th number deta hai.

## Code likho

Input padho, `registerKth` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:struck-register-branches-kth-v-run]]

Time complexity O(q log V) hai aur extra space O(q log V) hai.

Aam galti: edition v ke node ki jagah sabse naya node lena.

**Jodne aur ant se kaatne ki history ek tree hai, aur prefix versions uske nodes par rehte hain.**
