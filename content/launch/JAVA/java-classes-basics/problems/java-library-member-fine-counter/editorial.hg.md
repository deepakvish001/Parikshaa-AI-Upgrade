## Samasya

**Kaunsi class member ki books aur fine ko library ke rules ke hisaab se rakhti hai?**

```text
Input        Output
anu 1 bala   yes anu books=1 fine=0
5            no anu books=1 fine=0
1 1 0        yes anu books=0 fine=10
1 1 0        no anu books=0 fine=10
2 1 5        yes anu books=0 fine=0
1 1 0
3 1 10
```

`anu` ek book leti hai, doosri refuse hoti hai kyunki limit 1 hai, paanch din late lautati hai aur `10` fine banta hai. Pay karne tak borrow band.

## Samasya samjho

- Doosra member sirf naam se banta hai, to uski limit doosre constructor se aati hai.
- Refuse hui request par bhi card bina badle print hota hai.

> **Note:** pehle teen late din muft hain.

## Hal tak pahuncho

### Example 1: thoda thoda payment

Limit 2 wala member ek book leta hai aur 7 din late lautata hai. Chaar din ka paisa, to fine `20`. `pay(25)` fine se zyada hai, refuse. `pay(12)` ke baad `8` bacha, aur `borrow()` abhi bhi refuse. `pay(8)` ke baad `0`, aur borrow phir chalta hai.

**Kyun ye example?** isse dikhta hai ki thoda sa fine bhi rokta hai, aur zyada payment kuch nahi badalta.

### Brute force

`main` mein teen arrays, limits, books aur fines ke liye, do members ke liye chal jaate. Tab har rule loop mein hota, us data se door jise wo bachata hai.

### Optimal

Class ko chaar private fields do. Chhota constructor `this(name, 2)` se bade ko kaam deta hai, to shuru ki haalat ek hi baar likhi jaati hai. Har method pehle apna refusal test karta hai aur kuch chhoone se pehle `false` return karta hai. `toString` card banata hai, to `main` seedha object append karta hai.

## Code likho

Ek `Member` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `borrow` mein fine check bhoolna, ya chauthe din se ginne ke bajaye `5 * late` lagana. Dono bina late wapsi wale case mein pass aur uske baad fail.

**Pehle check, phir badlo, aur dono class ke andar rakho.**
