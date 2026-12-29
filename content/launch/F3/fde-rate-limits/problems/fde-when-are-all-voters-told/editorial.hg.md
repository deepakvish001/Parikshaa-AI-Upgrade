## Samasya

**Sirf limits se batao ki aakhri voter ko kis din aur kis minute mein pata chalega.**

```text
Input
1
{"voters": 80000, "per_call": 100, "per_minute": 40, "per_day": 500, "opens": 540, "closes": 1260, "start": 600}

Output
{"calls": 800, "clock": "09:07", "day": 2}
```

800 calls, jinme se 500 day 1 mein aati hain. Baaki 300 ko day 2 par aath minute chahiye, aur aathva minute 09:07 hai.

## Samasya samjho

- Har din par do limits hain: khud `per_day`, aur khule minute guna `per_minute`.
- Day 1 alag hai, kyunki sirf `start` se aage ke minute bache hain.
- `clock` wo minute hai **jisme** aakhri call jaati hai, uske baad wala nahi.

> **Note:** Asli kaam mein refuse hui calls aur galat numbers ke liye time jodo, aur officer ko us gunjaish ke saath din batao.

## Hal tak pahuncho

### Example 1: ek chhota kasba

25 calls, minute mein 10, din mein zyada se zyada 50, 09:00 se 18:00 tak khula, 17:58 par shuru. Day 1 ke do minute bache hain, isliye 20 calls jaati hain. Baaki 5 day 2 ko 09:00 par jaati hain.

**Kyun ye example?** Yahan pehla din apne ghanton se khatam hota hai, apni limit se nahi.

### Brute force

Ghadi ko minute by minute chalao. Is par bharosa karna aasaan hai, par lambe plan mein laakhon minute hote hain.

### Optimal

Calls ko upar round karo. Har din ki jagah nikalo, yaani dono limits mein se chhoti. Jab tak jagah se zyada calls baaki hain, jagah ghatao aur agli subah par jao. Aakhri din mein call number `left` pehli ke `(left - 1) // per_minute` minute baad jaati hai.

## Code likho

Input padho, `last_call` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(days) per case hai aur extra space O(1) hai.

Aam galti: `left - 1` ki jagah `left` ko divide karna. 300 calls aur 100 per minute par isse chautha minute aata hai jisme kuch bheja hi nahi jaata.

**Customer ko sabse dheemi limit se nikli hui date do, andaaza nahi.**
