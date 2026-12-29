Pata karo ki aaj kaunsi calls mana ho jaayengi, aur client se kam se kam kaunsi permissions maangni hain.

Naye client ka manager accounting firm ke raat ke jobs ko apna ledger use karne dega, par sirf ek baar, aur sirf jitna zaroori hai.

**`check_access(rules, granted, calls)` likho.**

- `rules`: ek list. Har rule batata hai ki kis call ko kaunsi permissions chahiye, **saari ki saari**: `{"call": "GET /v1/clients/{client}/ledgers", "needs": ["ledgers.read"]}`.
- `granted`: ek text, jo permissions hamare paas pehle se hain, beech mein space ke saath.
- `calls`: raat ke jobs ki calls, jaise `"GET /v1/clients/C104/ledgers?page=2"`. Jo call yahan do baar hai, wo tumhare jawab mein bhi do baar aati hai.

Niyam:

1. Call rule se tab milti hai jab method same ho aur dono paths mein `/` ke beech utne hi hisse hon, har hissa same. Curly brackets wala hissa, jaise `{client}`, kisi bhi ek hisse se mil jaata hai. Call mein `?` ke baad jo hai wo nahi ginta.
2. **List mein jo rule sabse pehle mile, wahi ginta hai.**
3. Jo permission `.write` par khatam hoti hai, use `.read` wali wahi permission bhi maana jaata hai: `ledgers.write` ko `ledgers.read`. Aur koi permission kisi doosri ki jagah nahi chalti: `ledgers.read.totals` alag word hai.

Teen lists wala **dict return karo**:

- `refused`: wo calls jo aaj mana ho jaayengi, `calls` ke kram mein
- `unknown`: wo calls jo kisi rule se nahi milti, `calls` ke kram mein
- `ask`: jo permissions maangni hain, sorted, kam se kam. Jaise, agar list mein `ledgers.write` hai, to `ledgers.read` nahi hona chahiye.
