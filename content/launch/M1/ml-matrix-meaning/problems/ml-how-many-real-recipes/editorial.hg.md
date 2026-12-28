## Samasya

**Wo recipes dhoondho jo apne upar ki recipes ka mix nahi hain.**

```text
Input   Output
1       2 1 3
4 3
1 2 0
2 4 0
0 1 1
1 3 1
```

Row 2 row 1 ka 2 guna hai aur row 4 row 1 plus row 3 hai, isliye sirf rows 1 aur 3 nayi hain.

## Samasya samjho

- Mix mein koi bhi maatra chalti hai, negative bhi.
- Leftover ko row ke likhe hue size se naapte hain, 1 se nahi.
- Nayi recipes kabhi powders se zyada nahi hotin.

> **Note:** Ginti notebook ke kram par nirbhar nahi hai. Kaunsi rows nayi kehlaati hain, wo hai.

## Hal tak pahuncho

### Example 1: teen chhoti recipes

Rows (2, 4), (1, 5), (3, 9). Row 1 nayi hai; uska sabse bada number 4 hai, doosre powder mein. Row 2 mein se uska 5/4 nikaalo: (-1.5, 0) bacha, nayi. Row 3 mein se 9/4 nikaalo: (-1.5, 0). Row 2 ka leftover ek baar nikaalo: kuch nahi bacha.

**Kyun ye example?** Koi row doosri ka multiple nahi hai, phir bhi teesri nayi nahi.

### Brute force

Exact fractions kabhi round nahi karte, par har step par unke digits badhte hain, isliye 500 guna 400 ke table par ye tareeka bahut zyada time lega.

### Optimal

Table ki copy lo aur har row ka sabse bada absolute number likh lo. Rows par neeche jao. Leftover line paar kare to row nayi hai: uska sabse bada leftover pivot chuno aur is row ki sahi maatra neeche ki sab rows se ek array step mein nikaalo. Iske baad pivot ka column neeche 0 hai.

## Code likho

Input padho, `new_recipes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m r n) hai aur extra space O(m n) hai.

Aam galti: Ek fixed chhote number se compare karna. Tab microgram wali recipe kho jaati hai, aur tonne wali mein bachi dhool asli lag sakti hai.

**Chhota tabhi matlab rakhta hai jab use shuru ke size ke saamne dekho.**
