## Samasya

**Do alag nested cards ka matlab ek kab hota hai?**

```text
Input                                    Output
1                                        same
{"runs":54,"out":false,"_note":"rain"}
{"out":false,"runs":54}
```

Sample 1 mein dono taraf public keys `runs` aur `out` hain, values 54 aur `false` ke saath. Unka order aur note ginti mein nahi aata.

## Samasya samjho

- Do objects par `===` poochta hai ki dono ek hi object hain kya, ye nahi ki ek jaise dikhte hain.
- `a[k]` gayab key aur `undefined` wali key dono ke liye `undefined` deta hai.

> **Note:** `typeof` array aur `null` ke liye bhi `"object"` kehta hai.

## Hal tak pahuncho

### Example 1: do chhoti score lines

`{"over":3,"ball":[1,4]}` ko `{"ball":[1,4],"over":3}` se compare karo. Dono do keys wale objects hain. `over` dono taraf hai aur 3 barabar 3. `ball` dono taraf array hai, length 2; 1 barabar 1 aur 4 barabar 4. Koi farak nahi mila, isliye jawab same hai.

**Kyun ye example?** keys ka order alag hai, phir bhi har value milti hai.

### Brute force

Har card ko sorted keys wale text mein badlo, private keys hata kar, phir text compare karo. `undefined` ka apna nishaan ho to sahi hai, par pehli key alag ho tab bhi poora text banta hai.

### Optimal

`===` se shuru karo, barabar simple values yahin nipat jaati hain. Koi ek taraf object nahi hai, ya `null` hai, to dono alag hain. Ya dono array hon ya dono nahi. Arrays mein length aur phir har index dekho. Objects mein private keys hatao, dono ginti milao, aur har key ke liye doosri taraf `Object.hasOwn` poochho, phir recursion se values compare karo.

## Code likho

Input padho, `sameCard` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s) hai aur extra space O(d) hai.

Aam galti: `b` mein key hai ya nahi ye pooche bina `a[k]` ko `b[k]` se compare karna.

**Kism same, keys same, values same, neeche tak.**
