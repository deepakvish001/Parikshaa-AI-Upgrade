## Samasya

**Teen offer ek saving rule kaise share karein jabki har ek rakam alag tareeke se nikalta hai?**

```text
Input           Output
10 15 4 10 20   flat 5 15
2               flat 35 15
2
5
```

Snack 10 ka hai. 2 packets par flat offer 5 maangta hai aur baaki 20, to 15 bachte hain. 5 packets par flat 35, free offer 40 maangta hai aur bulk shuru hi nahi hua.

## Samasya samjho

- `Offer` khud create nahi ho sakta, kyunki uske paas rakam ka rule nahi hai.
- Ek order par sirf ek offer lagta hai, sabse sasta.

> **Note:** barabar rakam par list mein pehle wala offer jeetta hai.

## Hal tak pahuncho

### Example 1: teen mein ek packet free

Price 6, `n = 2` aur 7 packets lo. Ek group mein 3 packets hain, aur 7 mein 2 poore group, to 2 free. Conductor 5 packets ke 30 deta hai. Parent ka `saving` 42 minus 30 karke 12 deta hai, bina jaane ki wo kis child ke liye chal raha hai.

**Kyun ye example?** isme dikhta hai ki group ka size `n + 1` hai.

### Brute force

Program mein teen alag blocks se bhi rakam aa jaati hai, par saving ka formula teen baar copy hota hai aur chautha offer aaye to program badalna padta hai.

### Optimal

Abstract class tay karti hai ki har offer kya kar sakta hai. Wo price rakhti hai, `name` aur `payable` ko abstract chhodti hai, aur `saving` ek baar likhti hai jisme `payable` call hota hai. Har child `super` se price upar bhejta hai aur dono methods bharta hai. Program `Offer` ka array rakhta hai, aur har call asli object ka method chalati hai.

## Code likho

Ek `Offer` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: group ka size `n` lena, ya bulk discount sirf `min` se upar dena.

**Saanjha kaam parent mein rakho aur jo hissa alag hai use abstract chhodo.**
