## Samasya

**Jodi wale results se faisla karo ki naya version kisi slice ko nuksaan karta hai ya nahi, aur nahi to kya wo sach mein behtar hai.**

```text
Input                 Output
1                     0.023437500 0.687500000 0.250000000
3 10 0.05             0.980468750 stop
1 1 1 1 1 1 1 0 0 1
0 0 0 0 0 0 0 1 1 1
1 1 1 1 1 1 1 0 0 0
0 0 0 0 0 1 1 1 1 1
0 0 1 1 1 0 0 0 0 1
```

Slice 0 ke saat sawaal broke hue aur koi fixed nahi hua. Factor 3 ke baad bhi uski value 0.023438 hai, 0.05 se neeche, isliye version ruk jaata hai.

## Samasya samjho

- Jin sawaalon ka result dono versions mein ek jaisa hai, unmein koi khabar nahi.
- Khaali slice bhi `s` mein gini jaati hai.
- `wait` ka matlab `ship` nahi: nuksaan ka saboot na hona faayde ka saboot nahi.

> **Note:** Do total scores ise chhupa dete hain. Version airport ke das sawaal theek karke refund ke chhe tod sakta hai, aur phir bhi behtar dikhega.

## Hal tak pahuncho

### Example 1: teen chhoti values

p values 0.03, 0.01 aur 0.02 hain. Order mein: 0.01 guna 3 matlab 0.03, 0.02 guna 2 matlab 0.04, aur 0.03 guna 1 matlab 0.03, jo 0.04 tak uthta hai. Purane order mein: 0.04, 0.03, 0.04.

**Kyun ye example?** Isme uthna bhi dikhta hai aur purane order mein wapas aana bhi.

### Brute force

Hazaaron digits wale exact whole numbers sahi hain, par 30,000 sawaalon ki ek slice ko hi aise hazaaron sums chahiye.

### Optimal

`tags` ka ek product broken row ke saath aur ek fixed row ke saath saari ginti de deta hai. Har chance ka log, log factorials ka sum minus $n \log 2$ hai; exponent sirf ant mein lo aur tail jodo. Sort karo, `s`, `s - 1`, aise hi aage se multiply karo, running maximum lo, 1 par roko aur values ko order ke raaste wapas likho.

## Code likho

Input padho, `release_gate` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s q) hai aur extra space O(s q) hai.

Aam galti: Pehle aadhe ki power n nikalna. Karib 1,075 throws ke baad float mein wo 0 hai, har p 0 ho jaata hai, aur achhe versions ruk jaate hain.

**Sirf wahi gino jo badla, aur har slice se poochhi gayi slices ki ginti ka daam lo.**
