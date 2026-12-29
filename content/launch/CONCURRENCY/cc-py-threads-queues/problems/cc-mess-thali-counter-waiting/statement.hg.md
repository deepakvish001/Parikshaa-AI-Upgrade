**Class `ThaliCounter` likho**, jise `ThaliCounter(cond)` se banate hain, jahan `cond` ek `threading.Condition` hai. Shuru mein koi thali nahi; jise `k` chahiye wo kam se kam `k` hone tak rukta hai.

- `add(k)` counter par `k` thaliyan aur rakhta hai.
- `take(k)` `cond` par tab tak sota hai jab tak kam se kam `k` thaliyan na hon, phir `k` hata kar return karta hai. Kam kabhi nahi leta.

Class ke aas paas ka program likha hua hai. Har student aur har `add` apne thread mein chalta hai. Output fixed rahe isliye ek time par ek hi thread chalta hai: jagaye gaye soye students ko ek ek karke baari milti hai, usi order mein jisme wo soye the, aur sabko agle event se pehle. Sirf `cond` se so; kisi aur tarah rukne wala program `STUCK` print karta hai.
