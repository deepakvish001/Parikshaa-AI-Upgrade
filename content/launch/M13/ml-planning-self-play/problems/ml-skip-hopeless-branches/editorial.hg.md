## Samasya

**Kanche ke game mein best play par lead nikalo, aur gino ki careful search kitne khatam games dekhti hai.**

```text
Input         Output
2             -3 8
3 3 2 0 1 1   -3 5
4 1 7
2 5 3
8 6 9
3 3 2 1 1 1
4 1 7
2 5 3
8 6 9
```

Neeche 6 par jaakar Neha se 9 khone par -3 milta hai, jo Kabir ke liye sabse achha hai. Baaki har pehli chaal -6 par roki ja sakti hai.

## Samasya samjho

- Lead poore game ki hai, isliye wo shuru se neeche saath jaati hai.
- Atka hua kancha game ko jaldi khatam karta hai, aur wo game bhi gina jaata hai.
- Kram lead ko kabhi nahi badalta, sirf ginti ko.

> **Note:** Strong game programs kram ke dam par jeete hain. Sabse achhi chaal pehle ho to lagbhag saare anton ka square root kaafi hai, isliye utne hi time mein dugni gehrai milti hai.

## Hal tak pahuncho

### Example 1: do chaalein, har ek par do jawab

Kabir ki pehli chaal lead 4 aur 6 deti hai, isliye uski keemat 4 hai aur `low` 4 ban jaata hai. Doosri chaal mein Neha ka pehla jawab 3 deta hai. Ab `high` 3 hai, 4 se upar nahi, aur uska doosra jawab chhod diya jaata hai: 3 games dekhe gaye.

**Kyun ye example?** Chhupa hua jawab jo bhi ho, Neha us chaal ko pehle hi 3 tak gira sakti hai, aur Kabir use nahi chunega.

### Brute force

Har ant dekho. 6 by 6 board ke beech se 11 chaalon ke baad 8,302 ant hain, kuch aur chaalon par ye ginti kai guna badhti hai, phir bhi careful search ki ginti pata nahi chalti.

### Optimal

Ek recursive function likho jisme jagah, bachi chaalein, ab tak ki lead, chalne wala, `low` aur `high` hon. Ant par ek gino aur lead return karo. Warna khaali padosi kram se aazmao aur dono limits neeche do. Har result ke baad `low` uthao ya `high` girao, aur dono milte hi ruk jao. Greedy kram ke liye ghatti toffees par stable sort karo, taaki barabar cells ka kram bana rahe.

## Code likho

Input padho, `careful_search` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity sabse bure case mein O(3^m) hai aur achhe kram par lagbhag uska square root; extra space O(R * C + m) hai.

Aam galti: Sirf wahi limit neeche bhejna jo abhi badli hai. Tab do baari upar ka vaada kho jaata hai, lead phir bhi sahi aati hai, aur ginti zyada.

**Chaal kitni buri hai ye jaanna zaroori nahi, bas itna ki wo tumhare paas wali se behtar nahi.**
