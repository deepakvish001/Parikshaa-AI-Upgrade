**Ek class `Board` likho jo bataye ki agli bus kitne minutes door hai, tracking service bimaar ho tab bhi, aur ye bhi ki number kitna bharosemand hai.**

Program ek `Board(track, timetable, fresh, stale, pause)` banata hai.

- `track(stop)` tracking service se poochta hai. Wo poore minutes lautata hai (0 matlab bus aa gayi) ya `TrackDown` raise karta hai.
- `timetable` ek dict hai: har stop ke liye wo minutes jo tab dikhane hain jab kuch behtar pata na ho.

Phir wo `minutes(now, stop)` call karta hai; `now` seconds me hai aur kabhi peeche nahi jaata. Ek pair lautao: minutes aur ek mark, jo `"fresh"`, `"stale"` ya `"default"` text hai. Ye steps kram se dekho; jis step par pehli baar jawab mile, wahi lautao:

1. **Nayi copy.** Is stop ki copy jo zyada se zyada `fresh` seconds purani hai: use mark `fresh` ke saath lautao. `track` ko call mat karo.
2. **Service.** `track(stop)` ek baar call karo. Jawab mile to use is stop ki copy banakar rakho, `now` par li hui, aur mark `fresh` ke saath lautao.
3. **Purani copy.** Is stop ki copy jo zyada se zyada `stale` seconds purani hai: use mark `stale` ke saath lautao.
4. **Timetable.** `timetable` se stop ka number mark `default` ke saath lautao.

**Pause.** `track` ki call second `f` par fail ho, to step 2 **saare** stops ke liye chhoda jaata hai jab tak `now - f`, `pause` se kam hai.

Sirf `track` ka jawab hi copy hai. Uski umar hamesha us second se gini jaati hai jab wo li gayi, chahe wo kitni baar dikhayi jaaye.

**Java, C++ aur JavaScript me.**

- Java: service ek object hai, `tracker.track(stop)`, aur `TrackDown` ek exception hai jise catch karna zaroori hai. `timetable` ek `Map` hai. `minutes` se `new Shown(minutes, mark)` lautao.
- C++: `track` ek function hai jo `TrackDown` throw karta hai, `timetable` ek `map` hai. `minutes` ek `pair` lautata hai.
- JavaScript: `track` bhi `TrackDown` throw karta hai, `timetable` ek `Map` hai. `minutes` ek array `[minutes, mark]` lautata hai.
