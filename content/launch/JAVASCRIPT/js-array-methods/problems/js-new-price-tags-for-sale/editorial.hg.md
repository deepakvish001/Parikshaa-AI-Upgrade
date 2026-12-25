## Samasya

**Sale ke prices naye array mein kaise banate hain jab purane bhi rakhne hain?**

```text
Input       Output
3 20        80 35 50
100 55 70   100 55 70
```

`off` 20 hai, to 100, 55 aur 70 ban jaate hain 80, 35 aur 50. Doosri line dikhati hai ki purana array nahi badla.

## Samasya samjho

- Naye array mein utne hi items hote hain jitne purane mein, usi order mein.
- Tag kabhi 1 se neeche nahi jaata.

> **Note:** program tumhare function ke baad `prices` print karta hai, isliye usme likhoge to dikh jaayega.

## Hal tak pahuncho

### Example 1: do saste items

Prices 8 aur 40 lo aur `off` 10. 8 ke liye difference -2 hai, jo 1 se kam hai, to tag 1 hoga. 40 ke liye difference 30 hai, to tag 30. Result 1 aur 30 hai, aur purane array mein abhi bhi 8 aur 40 hain.

**Kyun ye example?** isme sabse chhota tag aur normal kami dono dikhte hain.

### Brute force

`for` loop jo khaali array mein push kare, utne hi time mein kaam kar deta hai. Wo lamba hai, aur galat index se shuru karna ya galti se purane array mein likh dena aasaan hai.

### Optimal

`map` har item par tumhara function ek baar chalata hai aur jo value return ho use naye array mein usi jagah rakhta hai. To function ko bas batana hai ki ek price kya banega: `price - off` aur 1 mein se bada. Purana array sirf padha jaata hai.

## Code likho

Input padho, `newTags` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: saste items chhodne ke liye `filter` lagana, jisse naya array chhota ho jaata hai aur baad ke har price ka tag galat jagah chala jaata hai.

**Jab har item se ek naya item banana ho, `map` use karo.**
