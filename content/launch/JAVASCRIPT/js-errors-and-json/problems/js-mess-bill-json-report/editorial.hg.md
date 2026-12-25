## Samasya

**Data copy kiye bina `JSON.stringify` jo likhta hai use kaise badlein?**

```text
Input                                       Output
1 phone                                     {"students":[{"name":"asha","room":12,"due":"Rs 4.05","meals":["lunch","tea"],"paid":[null,"Rs 1.00"]},{"name":"ravi","room":7,"fine":"Rs 2.50","note":"late","meals":[],"paid":[]}],"total":"Rs 5.05"}
2 505
asha 12 99999 405 0 - 2 tea lunch 2 0 100
ravi 7 88888 0 250 late 0 0
```

Sample 1 mein phone keys gayab hain, asha ka `0` wala fine nahi likha gaya, aur array ke andar zero payment `null` dikhti hai.

## Samasya samjho

- Do hooks: class par `toJSON`, aur replacer argument.
- `undefined` property hata deta hai par array mein `null` ban jaata hai.
- `Set` ki apni keys nahi hoti, isliye bina madad `{}` print hota hai.

> **Note:** replacer poori value ke liye bhi ek baar chalta hai, khaali key ke saath.

## Hal tak pahuncho

### Example 1: zero fine

`{fine: money of 0}` ke liye engine pehle `toJSON` chalata hai aur `Rs 0.00` milta hai. Phir replacer key `fine` aur us string ke saath chalta hai, `this` object hota hai. `this.fine` ab bhi `Money` hai, uske paise 0 hain, to replacer `undefined` deta hai aur text `{}` banta hai.

**Kyun ye example?** isse dikhta hai ki check original object par hona chahiye.

### Brute force

Sab kuch badal kar doosri copy haath se banao, phir stringify karo. Memory aur code dono lagte hain, aur baad mein juda field aasaani se bhool jaata hai.

### Optimal

`toJSON` se paisa format karo. Replacer ko normal function likho, arrow nahi, taaki `this` holder ho. Objects ki hidden keys aur zero `Money` wali holder value ke liye `undefined` return karo. `Set` ko sorted array banao. Baaki har value jaisi aayi waisi lautao.

## Code likho

Input padho, `makeReport` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(size) hai aur extra space O(size) hai.

Aam galti: `value instanceof Money` test karna, jo kabhi sach nahi hota kyunki `toJSON` pehle chal chuka hai.

**toJSON pehle value badalta hai; faisla aakhir mein replacer ka hota hai.**
