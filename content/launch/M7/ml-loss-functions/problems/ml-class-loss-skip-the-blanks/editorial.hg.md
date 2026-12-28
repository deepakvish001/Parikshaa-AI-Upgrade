## Samasya

**Jin rows ka label hai unka mean class loss nikaalo, aur har logit ke liye uska slope, blank rows mein zeros ke saath.**

```text
Input    Output
1        500.34657359
3 2 -1   -0.25000000 0.25000000
0 0      0.00000000 0.00000000
5 1      0.50000000 -0.50000000
1000 0
0 -1 1
```

Entry 1 ki cost 0.69314718 hai aur entry 3 ki 1000. Entry 2 blank hai, isliye mean 2 se divide hota hai aur 500.34657359 deta hai.

## Samasya samjho

- `blank` har case ke saath diya hua number hai; usi se compare karo, andaaza mat lagao.
- Ek bhari hui row ke slopes ka sum 0 hota hai: sahi category jo paati hai, baaki wahi khoti hain.
- Koi bhari hui row na ho to divide karne ko kuch nahi, isliye rule se jawab 0 hai.

> **Note:** Alag lambai ke sentences ko ek table banane ke liye blanks se bhara jaata hai. Agar wo blanks gine jaate, to chhote sentences ka batch asal se behtar dikhta.

## Hal tak pahuncho

### Example 1: do bhari hui aur do blank rows

Chaar rows, unmein se do blank. Bhari hui rows apni sahi category ko 0.5 aur 0.8 chance deti hain. Unki costs 0.693147 aur 0.223144 hain, kul 0.916291. 2 se divide karke loss 0.458145 hai. 4 se divide karte to 0.229073 hota.

**Kyun ye example?** Galat divisor loss ko utna chhota karta hai jitne zyada blanks hon, jabki model wahi hai.

### Brute force

60 digit ke decimals lo, cell by cell. Wo $\exp(1000)$ rakh lete hain, lekin 60,000 cells mein bahut zyada time lagta hai.

### Optimal

Mask se bhari hui rows chuno. Har row ka sabse bada logit ghatao: chances wahi rehte hain aur koi power overflow nahi hoti. Chance ka log khiska hua logit minus row ke sum ka log hai. Loss sahi categories ke logs ka minus mean hai. Slopes wo chances hain jinmein sahi category par se 1 ghataya gaya, bhari hui rows ki ginti se divide kiye hue, aur zeros ki table mein likhe hue.

## Code likho

Input padho, `filled_rows_bill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · k) hai aur extra space O(n · k) hai.

Aam galti: Mask se pehle blank label se index karna. Label -1 koi error nahi deta; wo chupchaap aakhri category padh leta hai.

**Pehle mask, phir log chances, phir jo bacha usse divide.**
