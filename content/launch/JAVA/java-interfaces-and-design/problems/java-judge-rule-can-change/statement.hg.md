School ke sports day par har team ko `k` judges se `k` points milte hain. Point negative bhi ho sakta hai. Head teacher scoring rule kabhi bhi badal sakti hain.

Program mein `interface ScoreRule { int score(int[] points); }` hai. **Ise implement karne wali teen classes likho:**

- `SumAll` saare points jodta hai.
- `DropLowest` **ek** sabse kam point chhod kar baaki sab jodta hai. Ek judge ho to score `0` hai.
- `TopTwice` saare points jodta hai aur phir sabse bada point ek baar aur jodta hai.

Rule array ko badle nahi. Program ek current rule rakhta hai, shuru mein `SumAll`. Har team ke baad wo score aur array se pehle judge ka point print karta hai.
