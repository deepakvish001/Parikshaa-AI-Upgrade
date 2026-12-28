## Samasya

**Har khaane ke liye aage aane wale saare coins ka average nikaalo, jahan baad ke turns kam se kam gine jaate hain.**

```text
Input            Output
1                8.714286 8.571429 0.000000
3 1 2 0.500
0 1 2
0 4 10
0.50 0.50 0.00
```

Khaana 1 se 0.75 chance se ant milta hai; bekaar roll use wahin rakhta hai, isliye uski apni worth dono taraf aati hai.

## Samasya samjho

- Ant se aage ka roll use usi khaane par rakhta hai, bina coins ke.
- Wo ek baar le jaayi jaati hai aur jahan pahunchi us khaane ke coins milte hain.
- Aakhri khaane ki worth 0 hai: wahan se koi turn shuru nahi hota.

> **Note:** Khelne ka tay tareeka kitna achha hai, ye jaanna use sudhaarne se pehle aata hai. Khelna seekhne wale programs yahi do kadam dohrate hain.

## Hal tak pahuncho

### Example 1: do khaane aur ant

Ek side wala ek dice, keep 0.5, khaane 1 par 6 coins aur ant par 10. Khaane 1 se agla turn game khatam karta hai: worth 10. Khaane 0 se 6 milte hain aur wo khaane 1 par hai: 6 + 0.5 * 10 = 11.

**Kyun ye example?** Yahan door wala khaana pehle nikalta hai. Saanp ho to ye kram toot jaata hai, aur saare khaane ek saath hal karne padte hain.

### Brute force

Baar baar ek turn aur aage dekho. Keep 0.999 ho to badlaav har round mein hazaarwa hissa ghatta hai, isliye bees hazaar se zyada rounds lagte hain.

### Optimal

Table mein har khaane se har doosre khaane tak jaane ka chance rakho. Tab worths = average coins plus keep guna table guna worths. Unknowns ko ek taraf laao: identity minus keep guna table, guna worths, barabar average coins. Ek linear solve saare khaane deta hai, ghoomne wale bhi.

## Code likho

Input padho, `square_worth` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^3 + n * big) hai aur extra space O(n^2) hai.

Aam galti: Bekaar roll ko bhool jaana. Row ka jod tab 1 se kam hota hai aur ant ke paas ke khaane asal se saste dikhte hain.

**Ek turn aage dekhna equation deta hai, saare khaane milkar jawab dete hain.**
