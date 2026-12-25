## Samasya

**`call` aur `apply` khud kaise likhoge aur object ko theek waisa hi kaise chhodoge?**

```text
Input               Output
2 3                 115 115 - 1
100 0               30 30 - 1
50 0                0 115 - 1
call add 1 2 10 5
apply take 2 1 20
apply count 1 0
```

Account 1 mein 100 the aur 10 aur 5 aaye, isliye 115 dikhta hai. Account 2 se 20 nikle aur 30 bache. `null` list ka matlab `count` ko kuch nahi milta aur wo 0 deta hai.

## Samasya samjho

- `myCall` ko alag alag arguments milte hain, `myApply` ko ek array ya `null`.
- Line ke ant mein fields ki ginti batati hai ki tumne kuch peeche chhoda ya nahi.

> **Note:** throw karne wali withdrawal ke baad bhi safai karni hai.

## Hal tak pahuncho

### Example 1: counter function udhaar lena

Balance 8 aur `fn` 3 wala account lo, aur `take.myCall(account, 9)` chalao. Ek naya symbol `key` banta hai aur `account[key] = take` hota hai. Line `account[key](9)` method call hai, isliye `this` account hai. 9, 8 se zyada hai, to `take` throw karta hai. `finally` block `account[key]` delete karta hai, phir error caller tak jaata hai. Account mein phir do fields hain, aur `fn` abhi bhi 3 hai.

**Kyun ye example?** dono jaal ek saath dikhte hain: ek field jo overwrite nahi honi chahiye aur beech mein error.

### Brute force

Har job haath se account par kar do. Numbers sahi aate hain, par isse kisi bhi function ko chune hue `this` ke saath nahi chala sakte.

### Optimal

JavaScript mein `this` is baat se tay hota hai ki function kaise call hua. `obj.f()` mein wo `obj` hai. Isliye function ko object par lagao, aise hi call karo aur hata do. `Symbol()` key har purane naam se alag hoti hai, to kuch overwrite nahi hota. `finally` return ke baad bhi chalta hai aur throw ke baad bhi. `myApply` yahi karta hai, array ko spread karke, aur `null` ke liye `list || []`.

## Code likho

Input padho, `myCall` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total k) hai aur extra space O(k) hai.

Aam galti: key ke liye `fn` jaisa saadha naam lena: jis account mein pehle se `fn` hai wo use kho deta hai.

**Method call `this` set karti hai; Symbol se udhaar lo aur hamesha lauta do.**
