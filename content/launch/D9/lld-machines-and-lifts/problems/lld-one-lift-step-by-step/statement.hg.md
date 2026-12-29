**`Lift` class likho**, jo requests jama karti hai aur ek baar mein ek step karke unhe poora karti hai.

`Lift(top, start)` mein floor `0` se `top` tak hain. Wo `start` par khadi hai, direction `none` hai aur koi request nahi.

- `press(floor)`: lift ke andar ka button. Aisa floor na ho to false, warna true.
- `call(floor, direction)`: `floor` par koi `up` ya `down` jaana chahta hai. Aisa floor na ho, sabse upar ke floor par `up` ho, ya floor `0` par `down` ho to false, warna true.
- `floor()` aur `direction()`: lift kahan hai, aur `up`, `down` ya `none`.
- `waiting()`: jin floors par request hai unki nayi list, sabse neeche wala pehle, har ek ek baar. Program ko jo list milti hai use wo khaali kar deta hai.
- `addPanel(panel)`: ab se is panel ko har stop ki khabar milti hai.
- `step()`: ek kaam karta hai aur uska naam return karta hai.

Ek floor par press, `up` call aur `down` call teen alag requests hain. Jo request khuli hai use dobara maangne par true milta hai aur kuch nahi badalta.

`step()` pehla niyam leta hai jo fit ho. **Aage** ka matlab: lift ki direction mein aage ke kisi bhi floor par kisi bhi tarah ki request. Direction `none` ho to aage kuch nahi hota.

1. Koi request nahi: direction `none` ho jaati hai. `idle` return.
2. Aage kuch hai, aur is floor par press hai ya lift ki direction wali call: ye dono hat jaati hain, ulti direction ki call rehti hai. `open` return.
3. Aage kuch nahi, aur is floor par koi bhi request hai: is floor ki saari requests hat jaati hain. `open` return.
4. Warna lift ek floor chalti hai aur `up` ya `down` return karti hai. Aage kuch hai to direction wahi rehti hai. Nahi hai to pehle sabse paas wale requested floor ki direction leti hai; do barabar paas hon to `up`.

Khulne se direction nahi badalti.

`Panel` interface diya hua hai. Har `open` par, requests hatne ke baad, lift har panel par ek baar `opened(lift, floor)` call karti hai, jodne ke kram mein. Panel us call mein button daba sakta hai, isi floor ka bhi; wo agle step se gine jaate hain.

Python mein method ka naam `add_panel` hai.
