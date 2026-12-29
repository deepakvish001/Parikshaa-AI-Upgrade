Games ke scores ke liye class `Board` likho. Barabar score mein jo **us score tak pehle pahuncha** wo aage.

- `void add(String name, int points)`: player ke total mein `points` (negative ho sakte) jodo. Naya naam 0 se shuru karke judta hai. Board par maujood player ko `points` 0 ho to kuch nahi badalta, order bhi nahi.
- `void remove(String name)`: player jaata hai; anjaan naam ignore.
- `String top()`: `"score count first"`: sabse bada score, kitne players ka hai, aur unme pehla. Khaali ho to `"none"`.
- `String above(String name)`: is player se **strictly bade** sabse paas wale score ke liye `"first score"` do. Bada score na ho ya naam board par na ho to `"none"`.
