## Samasya

**Pointer wale struct ko aise kaise copy karein ki dono independent rahein?**

```text
Input            Output
2 4              hats 1 2 3 4
hats 1 2 3 4     hats 1 2 3 4
swords 9 9 9 9   capes 7 2 3 4
C 1 2
R 2 capes
W 2 1 7
P 1
```

Copy ke baad trunk 2 ke apne buffer mein `hats` ke letters hain. Wahan `capes` likhne se trunk 1 ko kuch nahi hota.

## Samasya samjho

- `label` pointer hai, isliye naam struct ke bahar rehta hai.
- `w` struct ke andar ka array hai, isliye struct assignment ke saath chala jaata hai.
- Rename us buffer mein likhta hai jis par `label` point karta hai.

> **Note:** `dst` aur `src` ek hi trunk ho sakte hain, aur `strcpy` ko buffer khud par copy nahi karna chahiye.

## Hal tak pahuncho

### Example 1: ek saanjha naam tag

Trunk A ka label buffer ek jagah hai, trunk B ka doosri jagah. Agar `B = A` likho to B ke `label` mein ab A ka address hai. B ka naam `masks` rakho aur A print karo: wahan bhi `masks` dikhega. `strcpy(B.label, A.label)` se B apna buffer rakhta hai aur rename B tak hi rehta hai.

**Kyun ye example?** galat copy tab tak sahi lagti hai jab tak koi ek ko badalta nahi.

### Brute force

Lists wali language mein har copy ke liye nayi list bana dete. C mein batana padta hai ki kaunse bytes copy hon.

### Optimal

`copyKit` mein agar dono pointer ek hi trunk hain to ruk jao, `strcpy` se characters `dst->label` mein copy karo, phir chaar weights. `swapKits` mein temporary `Kit` se seedha exchange safe hai: har buffer ka ek hi malik rehta hai, bas haath badalta hai. Functions pointer lete hain kyunki value se pass kiya struct copy hota hai aur uske badlaav kho jaate.

## Code likho

Input padho, `copyKit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q + n) hai aur extra space O(n) hai.

Aam galti: `*dst = *src` likhna, jisse do trunks ek hi label share karte hain.

**Struct copy shallow hoti hai: har pointer member ke peeche khud jao.**
