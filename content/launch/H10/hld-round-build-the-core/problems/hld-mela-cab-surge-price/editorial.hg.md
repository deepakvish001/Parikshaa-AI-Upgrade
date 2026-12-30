## Samasya

**Der se aaye pings aur baar-baar ke dekhne se har area ka ek shaant daam banao.**

```text
Input
13
{"window": 30, "hold": 20, "step": 40, "cap": 250, "near": {"mela": ["ghat"], "ghat": ["mela"]}}
ping 0 0 c1 mela
ask 1 mela r1
ask 2 mela r2
ask 3 mela r2
tick 5
ask 6 mela r1
ping 7 4 c1 -
ping 8 2 c1 ghat
tick 10
ask 21 mela r1
ask 22 ghat r3
tick 40

Output
r1 100
r2 100
r2 100
tick 5 ghat=140 mela=140
r1 100
tick 10 ghat=180 mela=180
r1 180
r3 180
tick 40 ghat=215 mela=215
```

2 riders ke saamne 1 cab hai, isliye target 200 hai, par `step` daam ko sirf 140 tak jaane deta hai. Cab khaali nahi rehti to target cap hai, 250, aur daam aage badhta hai: 180, phir 215.

## Samasya samjho

- `at` duniya ka samay hai, `now` server ka. Cab ki jagah `at` se tay hoti hai.
- Jo rider das baar dekhta hai wo phir bhi ek hi rider hai.
- Demand aur supply dono me ek jaisa milaan hota hai, isliye bina padosi wale area ka ratio wahi rehta hai.

> **Note:** Jis cab ka sabse naya ping purana hai ya "khaali nahi" kehta hai, wo kahin nahi ginti. Uski jagah usi cab ka aur purana ping wapas nahi aana chahiye.

## Hal tak pahuncho

### Example 1: ek leher jo khatam hoti hai

Daam 107, koi rider nahi bacha, target 100. Dooriyan 7, 3, 1 hain aur chaal 4, 2, 1. 3 ticks ke baad daam 100 hai. Neeche round karte to chaal 3, 2, 1, 0 hoti: daam 101 par ruk jaata.

**Kyun ye example?** Poore numbers ko aisi rounding chahiye jo pahunch jaaye. Upar round karna pahunchta hai, aur `step` phir bhi bade jhatke rokta hai.

### Brute force

Sab rakho aur har tick par phir padho. 3000 lines aur 700 ticks me ye har area ke liye lagbhag 2 million baar dekhna hai, aur shaam bhar badhta hai.

### Optimal

Har cab ka ek record, rider aur area ka ek samay, aur rider aur area ka ek promise rakho. Tick in par ek baar chalta hai, har area jodta hai, apne do baar aur padosi ek baar milata hai, poore division se target nikalta hai aur daam chalata hai. Saare daam ek hi ginti lete hain, isliye areas ka kram maayne nahi rakhta.

## Code likho

Ek `Surge` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(cabs + riders + areas) per tick, O(1) per ping and ask hai aur extra space O(cabs + riders) hai.

Aam galti: Do cheezon ke liye ek hi record rakhna: aakhri baar dekhne ka samay aur promise ka samay. Pehla har dekhne par badalna chahiye, doosra nahi.

**Jo fresh hai use gino, aadha raasta chalo, aur jisne daam dekh liya usse kiya vaada nibhao.**
