Aisa decorator likho jo har call log kare aur function ka naam aur help text bachaye.

**Decorator `logged` likho.** Decorated function ki har call par:

- call se pehle `-> name(a, b)` print karo: function ka naam aur uske arguments, comma aur space se jode hue,
- normal return ke baad `<- name value` print karo, aur wahi value return karo,
- agar function raise kare, to `!! name` print karo aur wahi exception caller tak jaane do.

Decorated function ka `__name__` aur `__doc__` original wala hi rehna chahiye. `functools.wraps` use karo.

Program ise `fare(km)` aur `seat(row, col)` par lagata hai. Wo `ValueError` pakad kar `rejected` print karta hai. Poochne par wo function ka `__name__` aur `__doc__` bhi print karta hai.
