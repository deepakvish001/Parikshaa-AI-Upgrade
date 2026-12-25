## Samasya

**Boreholes ke wo pairs gino, east me aur zyada gehre, jinke beech place aur depth dono se theek ek borehole hai.**

```text
Input         Output
6             2
1 4 2 6 3 5
```

Depths 1 aur 3 ke raaste me sirf 2 hai, kyunki 4, 3 se gehra hai. 2 aur 5 ke raaste me sirf 3 hai.

## Samasya samjho

- Points ki tarah socho: ek axis par place, doosre par depth. Raaste wala borehole pair ke rectangle ke andar hota hai.
- Rectangle me theek ek point hona chahiye, na zero na do.
- Ginti 2^31 se badi ho sakti hai.

> **Note:** Saari depths alag hain, isliye barabari ki chinta nahi hai.

## Hal tak pahuncho

### Example 1: ek cut jiske dono taraf ek stop hai

West half 20, 30 aur east half 25, 40 lo. 20 aur 40 ke raaste me 30 aur 25 dono hain. 30 aur 40 ke raaste me kuch nahi. 20 aur 25 ke raaste me bhi kuch nahi, kyunki 30 zyada gehra hai. To kisi pair me theek ek stop nahi.

**Kyun ye example?** Ek pair ke stops uske west ke stops plus east ke stops hain. Dono hisse alag gine ja sakte hain.

### Brute force

Saare pairs try karo aur beech ke boreholes gino. Har borehole se smart walk karke bhi ye karib 5 billion steps hai.

### Optimal

Road ko beech se kaato aur kam gehre se zyada gehre tak chalo. West ke borehole ko sirf uske east wale gehre west boreholes kharab karte hain. Jinka koi blocker nahi, unka ek stack rakho. Naya borehole tail pop karta hai; popped walon ka ab ek blocker hai aur wo doosre stack me jaate hain, jiski apni tail pehle phenk di jaati hai. Dono stacks depth se sorted rehte hain. East me bhi yahi karo. `j` ke liye isse do sabse gehri dikhne wali east depths milti hain, `B1 > B2`. East me ek stop: `B2` aur `B1` ke beech ke free west boreholes. West me ek stop: `B1` se gehre, ek baar blocked. Binary search dono gin deta hai.

## Code likho

Input padho, `countPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:exactly-one-blocking-borehole-run]]

Time complexity O(n log^2 n) hai aur extra space O(n) hai.

Aam galti: popped walon ko pop ke order me move karna. Tab doosra stack sorted nahi rehta.

**Monotone stack se nikla element khatm nahi hota: wo theek ek baar block hua hai.**
