Har insaan ko decision tree mein neeche bhejo aur har ka jawab aur poochhe gaye sawaalon ki ginti return karo.

Tree paanch arrays mein hai; node 0 upar hai. Sawaal wale node `i` ke liye:

- `feature[i]` column hai aur `threshold[i]` limit;
- row `left[i]` jaati hai jab `x[feature[i]] <= threshold[i]`, aur badi ho to `right[i]`.

Leaf mein `left[i]` aur `right[i]` dono `-1` (`feature` `-1`, `threshold` 0) aur jawab `value[i]`. Sawaal wale node ki `value` 0 hai aur kabhi jawab nahi. Nodes kisi bhi kram mein ho sakte hain: child ka number parent se chhota ho sakta hai.

**`walk_down(X, feature, threshold, left, right, value)` likho.** `X` ka shape `(n, d)`, har insaan ki ek row. `n` lambai ke **do arrays return karo**: har row ka jawab aur usse poochhe sawaalon ki ginti. Inputs mat badalna.
