School house ke test marks se teen steps me secret code banao. **Teen functions likho.**
- `after_bonus(marks, bonus)`: har mark me `bonus` judta hai, par wo `100` se upar nahi jaata.
- `passed(marks, cut)`: wo marks rakho jo `cut` ya usse zyada hain, usi order me.
- `house_score(marks)`: `0` se shuru karo. Order me har mark ke liye naya score `(score * 3 + mark) % 1000` hai. Aakhri score return karo; marks na hon to `0`.

Program inhe isi order me call karta hai: pehle bonus, phir naye marks par cut, phir pass hue marks ka score. Functions ko mile `marks` **sirf ek baar** padhe ja sakte hain. Pehle do functions list ya koi aur iterable return kar sakte hain.
