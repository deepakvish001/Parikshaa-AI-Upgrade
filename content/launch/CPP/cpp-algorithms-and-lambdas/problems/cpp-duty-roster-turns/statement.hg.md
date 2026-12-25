Ek hospital apne raat ke doctors ek list mein rakhta hai, aur position `0` wala doctor duty par hota hai. Ek **forward step** pehle doctor ko aakhir mein bhejta hai. Ek **backward step** aakhri doctor ko aage lata hai.

**Do functions likho.** Har ek list ko `k` steps ghumata hai aur us doctor ki nayi position return karta hai jo ghumane se **pehle** sabse aage tha.

- `int turnForward(vector<int>& duty, long long k)`
- `int turnBack(vector<int>& duty, long long k)`

List kabhi khaali nahi hoti, aur `k` list se bahut bada ho sakta hai. Lautayi position hamesha list ke size se chhoti hoti hai.
