## Samasya

**Aisa cart rakho jisme total hamesha uski lines ka total ho, aur jise bahar wale padh sakein par chhoo na sakein.**

```text
Input           Output
8               yes
add rice 50 2   yes
add tea 10 3    130
total           yes
change tea 5    150
total           rice:50:2 tea:10:5
lines           yes
remove rice     50
total
```

Rice ke 100 aur tea ke 30 milkar 130 hain. Tea ke paanch pieces se 150, aur rice ke bina 50 bachta hai.

## Samasya samjho

- Daam line ka hota hai, har baar jodne ka nahi.
- Mana karna pehle badlaav se pehle aata hai, warna mana hui call ka aadha hissa reh jaata hai.
- `Line` ke fields khule hain, isliye jiske paas wo hai wo use badal sakta hai.

> **Note:** Jo baat ek hi jagah rakhi ho, wo khud se ulti nahi ho sakti.

## Hal tak pahuncho

### Example 1: stationery ka bill

Pen 8 ke daam par aate hain, paanch: 40. Do aur 9 par aate hain, isliye saat pen 63 ke hain, 58 ke nahi. Program lines maangta hai aur apne pen 0 kar deta hai. Cart ab bhi 63 kehta hai. Terah pen aur aa sakte hain, chaudah mana hain.

**Kyun ye example?** 40 se 63 wala step wahi hai jahan chalta hua total galat hota hai.

### Brute force

Lines ke paas ek number `sum` rakho aur har method mein use theek karo. `total()` tez ho jaata hai, par ab sach do hain. Purane pieces ka naya daam, 0 par change aur mana hui call, har ek mein ek ko bhoolne ka mauka hai.

### Optimal

Sirf lines rakho, kram se, har naam ki ek. `total()` unhe jodta hai. `add` pehle pieces ki nayi ginti nikalta hai, zyada ho to mana karta hai, aur tabhi daam aur quantity saath mein set karta hai. 0 par `change` `remove` ko istemal karta hai, isliye line hatana ek hi jagah likha hai. `lines()` har line ke liye nayi `Line` banata hai: list bhi nayi, aur uske andar sab kuch bhi.

```text
   Cart                      1    0..20 pieces each
   - lines (hidden)  ------------> Line
   ----------------------    0..*  name, price, quantity
   add, change, remove
   total()  = sum over the lines
   lines()  ---- copies ----> [Line, Line, ...]
                                  ^
                                  |  edit, empty
                              the program
```

## Code likho

Ek `Cart` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) for a call, n the number of lines hai aur extra space O(n), and O(n) for each list given out hai.

Aam galti: List ko copy karna par lines ko nahi. Tab caller apni list aaram se khaali kar sakta hai, par `edit` phir bhi cart tak pahunchta hai, kyunki dono lists unhi objects ki taraf ishaara karti hain.

**Baat ek baar rakho, baaki nikalo, aur utni gehri copy do jitna caller likh sakta hai.**
