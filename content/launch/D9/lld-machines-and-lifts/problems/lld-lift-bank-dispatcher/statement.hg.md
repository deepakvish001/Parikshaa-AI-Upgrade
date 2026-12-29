**`NearestLift`, `LeastBusy` aur `LiftBank` classes likho**: lifts ka ek group, jisme lift chunne ka niyam kabhi bhi badla ja sake.

Do cheezein di hui hain: class `LiftView`, ek lift ki tasveer jisme `id`, `floor` aur `stops` hain (floors ki list, agla sabse pehle), aur interface `Dispatcher` jiska ek method hai: `choose(floor, views)` us lift ka `id` return karta hai jo `floor` par jaaye.

- `NearestLift()` wo lift chunta hai jiske aur `floor` ke beech sabse kam floors hain; barabar hon to chhota `id`.
- `LeastBusy()` sabse kam stops wali lift chunta hai; barabar hon to sabse paas wali; phir chhota `id`.

`LiftBank(count, top, dispatcher)` mein lifts `1` se `count` tak hain, sab service mein, floor `0` par, bina stops ke. Floors `0` se `top` tak hain.

- `call(floor)` aane wali lift ka `id` return karta hai, ya mana hone par `0`.
  - Aisa floor nahi, ya koi lift service mein nahi: `0`, aur dispatcher se nahi poochte.
  - Kisi lift ke stops mein ye floor pehle se ho to wahi lift return hoti hai. Kuch nahi badalta aur dispatcher se nahi poochte.
  - Warna dispatcher se theek ek baar poochte hain, `views()` dekar. Floor chuni hui lift ka aakhri stop banta hai. Jawab service wali koi lift na ho to `0`.
- `tick()`: stops wali har lift apne pehle stop ki taraf ek floor chalti hai, ya wahin ho to ruki rehti hai. Ab wo us floor par khadi hai to stop poora hua aur hat jaata hai. Jin lifts ne stop poora kiya unke id return hote hain, sabse chhota pehle.
- `setDispatcher(dispatcher)`: aage ke saare sawaalon ke liye yahi hai. Jo stops diye ja chuke hain wo wahin rehte hain.
- `takeOut(id)`: lift service se bahar jaati hai aur uske stops chale jaate hain. Phir unme se har ek, kram se, `call` ki tarah dobara diya jaata hai. Un jawabon ki list return hoti hai. Service mein aisi lift na ho to khaali list.
- `putBack(id)`: lift phir service mein hai, usi floor par jahan khadi thi. Aisi lift na ho ya wo service mein ho to false.
- `views()`: service wali saari lifts ke views, `id` ke kram mein.

Jise bhi views ki list milti hai, dispatcher ko bhi, wo use aur uske andar ka sab kuch badal sakta hai. Bank par iska asar nahi hona chahiye.

Python mein: `set_dispatcher`, `take_out`, `put_back`.
