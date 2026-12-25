## Samasya

**Har sawaal ke liye orders a se b tak ke wo charges jodo jo ghar i ko cover karte hain.**

```text
Input     Output
5 4 5     118
1 3 10    107
2 5 7     0
3 3 100   1
1 5 1     7
3 1 4
3 2 3
1 2 3
5 4 4
2 2 2
```

Har jawab sirf un orders ko ginta hai jinka number span ke andar hai aur jo ghar ko shaamil karte hain.

## Samasya samjho

- Input me order ki jagah hi uska number hai.
- Sawaal ek ghar aur order numbers ka span tay karta hai, gharon ka nahi.
- Saare orders sawaalon se pehle maujood hain, to sawaal kisi bhi kram me solve ho sakte hain.

> **Note:** Har sawaal par orders ka span dekhne me worst case m guna q kaam hota hai.

## Hal tak pahuncho

### Example 1: do gharon par teen orders

Orders (1,2,5), (2,2,3) aur (1,1,4) hain. Ghar 2 ke liye orders 2 se 3 poochho. Order 3 ke baad ghar 2 par 8 hai. Order 1 ke baad 5 tha. Farq 3 hi jawab hai, aur wo theek order 2 hai.

**Kyun ye example?** Isse dikhta hai ki pehle ke orders ek ghatane se hat jaate hain, bina unhe dobara dekhe.

### Brute force

Har sawaal ke liye a se b tak orders scan karo. Dono 5·10^4 hon to 2.5·10^9 tak checks.

### Optimal

Orders a..b ka charge total(b) minus total(a-1) hai, jahan total(t) order t ke baad ghar i ka paisa hai. Dono pata samay par ek-ek value hain. To har samay ke liye likh lo kaunse sawaal ko wo chahiye. Phir orders ko unke kram me dobara chalao. Differences par binary indexed tree do point updates se ghar l..r me x jodta hai aur prefix sum se ek ghar padhta hai. Order t ke baad t par ruke saare sawaal lo: b wali value jodo, a-1 wali ghatao. Samay 0 par sab zero hai.

## Code likho

Input padho, `houseCharges` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:surcharge-orders-house-audit-run]]

Time complexity O((m + q) log n) hai aur extra space O(n + m + q) hai.

Aam galti: a-1 ki jagah order a ke baad ki value lena, jisse span ka pehla order chhoot jaata hai.

**Samay ke span wala sawaal do pal ke sawaal hain; samay ko ek baar chalate hue dono ka jawab do.**
