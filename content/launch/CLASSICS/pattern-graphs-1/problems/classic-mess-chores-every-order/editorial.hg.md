## Samasya

**Kaamon ka har wo order print karo jo saare rules maane, sabse chhota pehle.**

```text
Input   Output
3 1     1 2 3
1 3     1 3 2
        2 1 3
```

Sirf ek rule hai jo kaam 1 ko kaam 3 se aage rakhta hai. Kaam 2 kahin bhi ja sakta hai, to wo teeno jagah leta hai.

## Samasya samjho

- Rule `a b` sirf `a` ko pehle rakhta hai, theek pehle hona zaroori nahi.
- Orders number dar number compare hote hain, to 2, 10 se pehle aata hai.
- Rules me circle ho to `NONE`.

> **Note:** Valid orders ki ginti chhoti hai, par 15 kaamon ke permutations bahut zyada hain. Sirf wahi orders banao jo chal sakte hain.

## Hal tak pahuncho

### Example 1: chaar kaamon par do rules

Kaam 1 se 4 lo, rules 1 pehle 4 se aur 3 pehle 4 se. Kaam 4 ko dono chahiye, to wo aakhir me hai. Pehle teen kisi bhi order me free hain, to `1 2 3 4` se `3 2 1 4` tak chhe lines milti hain.

**Kyun ye example?** Do pehle-wale kaamon wala kaam dikhata hai ki wo tabhi free hota hai jab aakhri wala bhi ho jaye.

### Brute force

Har permutation try karo aur har rule check karo. 15 kaamon ke liye ye million million se zyada permutations hain, time limit se bahut bahar.

### Optimal

Kaam tab free hai jab use se pehle wale saare kaam use ho chuke hon. Pehle free kaam baar baar lo; kuch kaam kabhi na liye jaayen to circle hai aur jawab `NONE` hai. Warna har free kaam ko chhote number se order me jodo, aage search karo, phir hatao. Circle na ho to har adhoora order poora ho sakta hai, to koi mehnat bekaar nahi jaati, aur chhote number pehle try karne se dictionary order milta hai.

## Code likho

Input padho, `allOrders` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-mess-chores-every-orde-run]]

Time complexity O(n² + n · K) hai aur extra space O(n) hai.

Aam galti: har kaam ke liye sirf ek pehle wala kaam rakhna, ya circle check chhod dena.

**Free task chuno, andar jao, wapas lo, agla try karo.**
