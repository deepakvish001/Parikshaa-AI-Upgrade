## Samasya

**Kaunsa generator boriyon ko ek ek karke dekhta hai aur har ek ko maange jaane par hi parakhta hai?**

```text
Input      Output
3 5 50     60
40 60 70   -1
next       -1
limit 80
next
add 90
next
```

40 chhoot jaata hai aur 60 milta hai. Phir limit 80 hoti hai, 70 chhoot jaata hai aur list khatam, to `-1`. Generator khatam ho chuka hai, isliye nayi 90 wali bori par bhi `-1`.

## Samasya samjho

- List aur `box` wahi objects hain jinhe program baad mein badalta hai, isliye unhe der se dekhna hai.
- `-1` program tab print karta hai jab tumhare generator ke paas aur kuch nahi.

> **Note:** kahin bhi list mat banao, aur shuru mein `box[0]` ko variable mein mat rakho.

## Hal tak pahuncho

### Example 1: badalti limit

Boriyan `5 8 6` aur limit 7 lo. Pehli request 5 chhod kar 8 deti hai. Ab limit 6 ho jaati hai. Agli request 8 ke baad se shuru hoti hai, 6 paati hai, 6 se compare karke de deti hai. Shuru mein bani list mein sirf 8 hota aur jawab `-1` aata.

**Kyun ye example?** isse dikhta hai ki position aur limit alag tareeke se yaad rehte hain.

### Brute force

Position haath se rakho aur har request par aage badhao. Ye sahi aur linear hai, par code zyada hai, kyunki Python position khud yaad rakh leta hai.

### Optimal

`(w for w in sacks if w >= box[0])` likho. Python list ka iterator turant le leta hai, par shart sirf request ke dauraan check karta hai. Isliye har bori us waqt ki limit se parakhi jaati hai, end se pehle judi boriyan bhi milti hain, aur har bori ek hi baar padhi jaati hai. Pehle `StopIteration` ke baad generator dobara shuru nahi hota.

## Code likho

Input padho, `view` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q) hai aur extra space O(1) hai.

Aam galti: square brackets lagana, jo saari boriyan turant chun leta hai, ya `box[0]` ko variable mein save karna.

**Round brackets ka matlab hai kaam abhi nahi, baad mein.**
