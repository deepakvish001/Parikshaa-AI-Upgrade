Kal Kabir ek tea estate jaa raha hai, jo uski accounting firm ka naya client hai. Estate ka manager firm ke raat ke jobs ko apna ledger use karne dega, par sirf ek baar, aur sirf jitna zaroori hai. Isliye Kabir ko aaj hi pata hona chahiye ki kya maangna hai.

Permission ek word hai, jaise `ledgers.read`. Ledger service rules ki ek list deti hai. Rule batata hai ki kis call ko kaunsi permissions chahiye, **saari ki saari**: `{"call": "GET /v1/clients/{client}/ledgers", "needs": ["ledgers.read"]}`.

**`check_access(rules, granted, calls)` likho.** `granted` ek text hai: jo permissions hamare paas pehle se hain, beech mein space ke saath. `calls` raat ke jobs ki calls hain, jaise `"GET /v1/clients/C104/ledgers?page=2"`.

- Call rule se tab milti hai jab method same ho aur dono paths mein `/` ke beech utne hi hisse hon, har hissa same. Curly brackets wala hissa, jaise `{client}`, kisi bhi ek hisse se mil jaata hai. Call mein `?` ke baad jo hai wo nahi ginta.
- **List mein jo rule sabse pehle mile, wahi ginta hai.**
- Jo likh sakta hai wo padh bhi sakta hai: `ledgers.write` ko `ledgers.read` bhi maana jaata hai. Aur koi permission kisi doosri ki jagah nahi chalti. `ledgers.read.totals` alag word hai.

Teen lists wala dict lautao:

- `refused`: wo calls jo aaj mana ho jaayengi, `calls` ke kram mein
- `unknown`: wo calls jo kisi rule se nahi milti, `calls` ke kram mein
- `ask`: jo permissions maangni hain, sorted, kam se kam. Agar list mein `ledgers.write` hai, to `ledgers.read` nahi hona chahiye.
