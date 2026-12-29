Teen nested dictionaries ka reservation chart sambhalo: `chart[train][coach][seat]` passenger ka naam hai. Chart me **koi khaali dictionary nahi** honi chahiye: train ya coach usme tabhi tak hai jab tak uski kam se kam ek seat booked hai.

**Do functions likho.**

- `book(chart, train, coach, seat, name)` seat book karke `True` return kare. Seat pehle se booked ho to kuch na badle aur `False` return kare.
- `cancel(chart, train, coach, seat)` seat khaali kare aur uspar jo naam tha wo return kare. Seat booked na ho to kuch na badle aur `None` return kare.

`train`, `coach` aur `name` strings hain, `seat` integer hai. Functions ke aas paas ka program reports print karne ke liye chart ko seedha padhta hai.
