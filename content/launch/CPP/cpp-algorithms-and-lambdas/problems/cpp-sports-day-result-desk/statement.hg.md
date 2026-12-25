Sports day par result desk ko ek race ki `n` slips milti hain, har runner ki ek: naam, time, house aur ek flag jo runner disqualified ho to `1` hai. Houses `m` hain.

Tumhare code ke aas paas ka program slips ko `Runner` objects mein padhta hai aur print karta hai. **Ye chaar functions likho:**

- `void standings(vector<Runner>& r)`: finishers (flag `0`) pehle, tez time pehle; barabar time wale slips ke order mein. Uske baad disqualified runners, slips ke order mein.
- `vector<int> ranks(const vector<Runner>& r)`: arranged list ke har finisher ki ek rank. Barabar time par same rank, aur agli ranks skip hoti hain: `1, 2, 2, 4`.
- `vector<long long> housePoints(const vector<Runner>& r, const vector<int>& rank, int m, int top)`: rank `k` wala finisher apne house ko `top - k + 1` points deta hai, ya wo negative ho to `0`.
- `int between(const vector<Runner>& r, int finishers, int low, int high)`: kitne finishers ka `low ≤ time ≤ high` hai. Desk ye `q` baar poochti hai.
