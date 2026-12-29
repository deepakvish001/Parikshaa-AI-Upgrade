## Samasya

**Fine waise nikalo jaise notice kehta hai: shuru hua hafta poore hafte jitna hi padta hai.**

## Samasya samjho

Har branch ne computer ke hisaab se zyada liya. 14 branches ek hi tarah se cheating karein to shak computer par karo.

`days / 7` 2 whole numbers ko divide karta hai. SQLite tab baaki hissa gira deta hai, aur PostgreSQL aur kai aur databases bhi. 4 din 0 hafte ban jaate hain, 13 din 1. Query ek hafta muft mein de deti hai, siwaay un books ke jo theek 7, 14 ya 21 din late hain. Notice padhne wale clerks sahi the.

> **Note:** 1 divide ke nishaan ki wajah se kisi par likh kar ilzaam laga. Report logon par dosh daale to pehle use 3 rows par haath se check karo.

## Hal tak pahuncho

**Kyun ye example?** Sample 1 mein 4, 6 aur 13 din late books hain, isliye har ek ka ek hafta khota hai. RIVER ki doosri book apni keemat ki limit par ruk jaati hai, aur wahan dono tareeke ek hi jawab dete hain.

Humein **upar** round karna hai. Division se pehle 6 jodne se ho jaata hai: 1 ban jaata hai 7 aur deta hai 1, 7 ban jaata hai 13 aur phir bhi 1, 8 ban jaata hai 14 aur deta hai 2.

`days / 7 + 1` kyun nahi? 4 aur 13 ke liye sahi hai, 7 ke liye galat. `ROUND(days / 7.0)` kyun nahi? 3 din late ka kuch nahi lagega.

Pehle har book ko round karo, phir jodo. Branch ke din pehle jod doge to shuru hue hafte ek doosre mein ghul jaayenge, aur 2 rates aur limits bhi.

## Code likho

`CASE WHEN fine_ps > price_ps` mein NULL keemat true nahi hoti, isliye `ELSE` poora fine rakhta hai. Notice yahi chahta hai.

[[code-tabs]]

## Jaancho aur seekho

1, 7, 8 aur 14 din, gayab keemat, aur aisa fine jo theek keemat ke barabar ho, test karo.

**Time complexity:** `N` returns ke liye `O(N log N)`.

**Pehla message head office ko jaata hai, aur doosra Meenakshi ke clerks ko: "Aap sahi the."**
