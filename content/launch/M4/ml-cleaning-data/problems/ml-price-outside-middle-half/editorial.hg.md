## Samasya

**Program ko theek karo taaki har daam apne hi item ke fences se dekha jaaye.**

```text
Input     Output
1         17.000000 592.500000
5 2 1.5   25.000000 612.500000
20 600    0 0
22 610    0 0
21 590    0 1
90 605    1 0
20 600    0 0
```

Namak ke fences 17 aur 25 hain, isliye 90 alag dikhta hai; ghee ke 592.5 aur 612.5 hain, isliye 590 alag dikhta hai.

## Samasya samjho

- `low` aur `high` mein har column ka ek number hai.
- `k` batata hai ki daam beech ke aadhe se kitni chaudai bahar ja sakta hai.
- Fence par khada daam theek hai.

> **Note:** Ek daam bekaabu ho to bhi quartiles mushkil se hilte hain, isliye ye niyam mean wale niyam se zyada bharose ka hai.

## Hal tak pahuncho

### Example 1: masale ka kona

Daam 30, 32, 34, 36, 70 aur k = 1. Quartiles 32 aur 36 hain, chaudai 4. Fences 28 aur 40 hain, isliye sirf 70 ajeeb hai.

**Kyun ye example?** Yahan ek bekaabu daam kisi quartile ko nahi badalta, isliye wo khud ko chhupa nahi sakta.

### Brute force

Ek baar mein ek column nikalo, sort karo, formula lagao aur loop mein har daam milao. Sahi hai, par 100 items ke liye likhna lamba hai.

### Optimal

Toote program ne poori table bina axis ke `np.percentile` ko de di. Saste aur mehnge item mil gaye, beech ka aadha lagbhag 21 se 600 tak phail gaya, aur kuch bahar nahi bacha. `axis=0` se har column ki ek entry milti hai, aur table `c` fences ki row se apne aap mil jaati hai. Doosri galti tulna mein hai: ek hi daam ho to chaudai 0 hai, dono fence usi daam ke barabar hain, aur `<=` sabko ajeeb keh deta hai. `<` aur `>` lagao.

## Code likho

Input padho, `odd_prices` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c · n log n) hai aur extra space O(n · c) hai.

Aam galti: Program par isliye bharosa karna ki wo chal jaata hai. Axis na do to NumPy shikayat nahi karta; bas kisi aur sawaal ka jawab deta hai.

**Batao ki kaunsa axis chahiye, phir aisa column test karo jiski saari values barabar hain.**
