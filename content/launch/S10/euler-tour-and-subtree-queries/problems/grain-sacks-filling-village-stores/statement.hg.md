Ek pahadi ilake me `n` gaon hain. Gaon `1` sabse upar hai, aur baaki har gaon `v` se ek raasta `parent[v]` tak upar jaata hai, to gaon ek tree banate hain. Gaon `v` ke godaam me zyada se zyada `cap[v]` boriyan aati hain. Shuru me saare godaam khaali hain.

**`v` se porter ka round** `v` aur uske neeche ke har gaon me is kram me jaata hai: pehle khud gaon, phir uske neeche wale padosi ek-ek karke, **chhota number pehle**, aur ek padosi ke neeche ke saare gaon khatam karke hi agla.

`q` events hote hain:

- `1 v L`: porter `L` boriyan lekar `v` se round shuru karte hain. Har gaon ke godaam me wo utni boriyan daalte hain jitni abhi aa sakti hain. Boriyan khatam ho jaayen ya round poora ho jaaye to round ruk jaata hai. Bachi boriyan wapas chali jaati hain.
- `2 v`: **batao ki `v` aur uske neeche ke saare gaon me abhi kul kitni boriyan hain.**
- `3 v`: gaon `v` ka godaam (sirf wahi) khaali kar diya jaata hai.

Function `storeTotals(n, parent, cap, events)` likho (Python aur C me: `store_totals`) jo type 2 ke har event ke liye ek total lautaye.
