**`Computer` class likho**, jiski ek call `boot()` computer ke parts ko kram se chalu kare aur pehle fail hone wale part par ruk jaaye.

Ye classes tumhare hisse ke upar di hui hain:

- `Power`: `turnOn()` true return karta hai, fail hone par false; `turnOff()`.
- `Memory`: `check()` batata hai ki kitne MB theek hain.
- `Disk`: `read(sector)` wahan rakhe system ka naam deta hai, aur kuch na ho to khaali text. Sector `0` main hai, sector `1` spare.
- `Cpu`: `run(system, mb)` true return karta hai, fail hone par false; `halt()`.

Tumhe `Computer(power, memory, disk, cpu, need)` likhna hai, do methods ke saath. `boot()` ek shabd return karta hai:

1. Computer pehle se chal raha hai: `already`, aur kisi part ko call nahi jaati.
2. `turnOn()` fail: `no-power`.
3. `check()` `need` se kam de: `no-memory`.
4. Sector `0` padho; sirf wo khaali ho to sector `1` padho. Dono khaali: `no-disk`.
5. `run` ko mila hua system aur `check()` ke diye MB do. Fail ho: `no-run`.
6. Warna computer chal raha hai: `ready`.

Fail hone par aage ke kisi part ko call nahi jaati. `no-memory`, `no-disk` aur `no-run` ke baad `turnOff()` ek baar call karo; `no-power` ke baad nahi. Do boot ke beech parts theek ya badle ja sakte hain, isliye **har boot sab parts se phir poochta hai**.

Chalte computer ka `shutDown()` pehle `halt()`, phir `turnOff()` call karta hai aur true return karta hai. Chal nahi raha ho to: false, aur koi call nahi. Computer chalte waqt koi part kharab ho to agle boot tak kuch nahi badalta.

Python mein: `turn_on`, `turn_off`, `shut_down`.
