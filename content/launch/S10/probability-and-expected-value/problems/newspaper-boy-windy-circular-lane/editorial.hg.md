## Samasya

**Random walk ke har subscriber tak pahunchne ka expected time nikaalo.**

```text
Input      Output
4 0 75 2   598946616
1 3
```

Sample 1 me pehla padaav 1 minute aur doosra average 16/5 minute leta hai.

## Samasya samjho

- Kadam `p` percent chance se aage, warna peeche.
- Start par subscriber ho to turant serve ho jaata hai.
- Gali bahut lambi hai, subscribers kam hain.

> **Note:** Walk kood nahi sakti, isliye visited ghar hamesha ek arc hote hain.

## Hal tak pahuncho

### Example 1: har taraf ek target

p = 75 lo, ek target 1 kadam peeche aur ek 1 kadam aage. Walk 1 minute me khatam, 3/4 chance se aage. r = 1/3 ke saath formula (1 − 1/3)/(1 − 1/9) = 3/4 deta hai.

**Kyun ye example?** Ye do facts do targets ke beech ke saare gharon ki jagah le lete hain.

### Brute force

Har ghar aur serve hue set ke liye ek equation. Yahan dono numbers bahut bade hain.

### Optimal

start ko ek point maan kar jodo aur k points sort karo. Serve hue points circular order me ek block hain, aur ladka uske kisi ek sire par hai. Agla naya point block ke theek left ya right hai. Maano wo a kadam peeche aur b kadam aage hain (ek doori me block paar karna bhi hai), aur r = (100−p)/p. Aage wale par pehle pahunchne ka chance P = (1−r^a)/(1−r^(a+b)) hai. Har minute wo average (2p−100)/100 khisakta hai, to time ((a+b)P − a) bata usse. Table bade blocks se chhote bharo; sirf do rows chahiye.

## Code likho

Input padho, `deliveryTime` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:newspaper-boy-windy-circular-l-run]]

Time complexity O(m^2 · log M) hai aur extra space O(length + m) hai.

Aam galti: door wali doori me block ki chaudai jodna bhool jaana.

**Line ya gole par walk ek interval visit karti hai, to uske sire rakho.**
