Bus stand ki desk par do chhote functions hain: `fare(km)` aur `seat(row, col)`. Manager ko har call ki log line chahiye, aur help screen par har function ka sahi naam aur help text dikhna chahiye.

**Decorator `logged` likho.** Decorated function ki har call par:

- call se pehle `-> name(a, b)` print karo: function ka naam aur uske arguments, comma aur space se jode hue,
- normal return ke baad `<- name value` print karo, aur wahi value return karo,
- agar function raise kare, to `!! name` print karo aur wahi exception caller tak jaane do.

Decorated function ka `__name__` aur `__doc__` original wala hi rehna chahiye. `functools.wraps` use karo.

Program `ValueError` pakad kar `rejected` print karta hai. Poochne par wo function ka `__name__` aur `__doc__` bhi print karta hai.
