Food app me kholi hui screens par back aur forward navigation design karo.

App `home` screen se shuru hota hai. Har screen ka ek number hai.

- `visit(page)`: `page` kholo. Jo kuch aage tha wo bhula diya jaata hai. Lekin agar `page` **pehle se screen par hai**, to kuch bhi nahi badalta.
- `back(steps)`: `steps` screens peeche jao. Utni na hon to sabse purani par ruk jao.
- `forward(steps)`: `steps` screens aage jao. Utni na hon to sabse nayi par ruk jao.

Har method ke baad jo screen dikh rahi hai wo lautao.

**Class `ScreenTrail` likho**, constructor `ScreenTrail(home)` aur ye teen methods ke saath. C me constructor `trail_new` hai aur methods `visit`, `go_back` aur `go_forward`.
