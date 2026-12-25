## Samasya

**Aisa bill kaise chhapein jiske columns hamesha seedhe rahein?**

```text
Input           Output
2               001|rice....|...2|....91.00|
A rice 2 4550   002|soap....|...1|....30.00|
A soap 1 3000   TOTAL...............121.00|
                TOTAL.................0.00|
```

Rice `2 * 4550 = 9100` paise ka hai, 9 chaude column mein `91.00` dikhta hai. Total line `A` ki dono rows jodti hai, aur `B` `0.00` dikhata hai.

## Samasya samjho

- Width sirf minimum hai: lamba number column ko dhakelta hai.
- `%.8s` ki precision hi lambe naam ko kaatti hai.

> **Note:** har counter ke apne row number aur apna sum hai.

## Hal tak pahuncho

### Example 1: lamba naam aur chhota daam

`matchsticks`, 25 paise ke 4 piece, pehli row lo. Number `001` banta hai. Naam katkar `matchsti` hota hai. Quantity `4` hai jiske aage teen spaces hain. Amount `100` paise hai, `1.00` likha jaata hai jiske aage paanch spaces hain.

**Kyun ye example?** ek hi row mein zero padding, kaatna aur right alignment dikh jaate hain.

### Brute force

Har hisse ke letters khud gino aur loop mein spaces jodo. Sahi ban sakta hai, par ek galat ginti column bigaad deti hai.

### Optimal

Ek format string chaaron widths bata deta hai. Sum ko paise mein `long` mein rakho, kyunki lagbhag das crore paise wali 300 rows `int` ki limit paar kar deti hain. `100.0` se bhaag sirf chhapne ke liye do. `Locale.ROOT` pakka karta hai ki decimal mark point ho, computer kisi bhi bhasha par ho.

## Code likho

Ek `Bill` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: `%-8s` likhna, jo bharta hai par kaatta nahi, to ek lamba item naam aage ke har column ko khiska deta hai.

**Widths ek baar format string mein bolo aur padding Java ko karne do.**
