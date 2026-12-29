**`PluginHost`, `Greeter` aur `SaveCounter` dobara likho**, taaki plug-in sirf wahi hooks likhe jo use chahiye.

Ek text editor apne plug-ins ko tab bulata hai jab wo start hota hai, jab file save hoti hai aur jab wo stop hota hai. Aaj host sirf `FullPlugin` ke bachche leta hai, ek class jisme teen hooks hain, zyada tar khaali. Naye plug-ins ko wo class nahi chahiye.

Diye hue hain `Log`, jiska `write(line)` ek line chhapta hai, aur chaar chhote interface:

- `Plugin`: `name()`. Ye har plug-in ke paas hai.
- `StartHook`: `onStart()`; `SaveHook`: `onSave(file)`; `StopHook`: `onStop()`. Plug-in ke paas in teen mein se koi bhi ho sakte hain.

Ye likho:

- `Greeter(name, log)` ke paas sirf start hook hai: wo `<name> hello` likhta hai.
- `SaveCounter(name, log)` ke paas sirf save aur stop hook hain. Wo saves chupchaap ginta hai; stop par `<name> saved <count>` likhta hai aur phir 0 se ginta hai.
- `PluginHost()`, jo shuru mein running nahi hai:
  - `add(plugin)`: is naam ka plug-in pehle se ho to `false` return karta hai aur kuch nahi karta. Warna use rakhta hai aur `true` return karta hai. Host running ho to naye plug-in ka start hook usi waqt call hota hai.
  - `start()`: start hooks ko add hone ke kram mein call karta hai. Pehle se running ho to `false` return karta hai aur kuch call nahi karta.
  - `save(file)`: save hooks ko add hone ke kram mein call karta hai. Running na ho to `false` return karta hai aur kuch call nahi karta.
  - `stop()`: stop hooks ko **add hone ke ulte kram mein** call karta hai. Running na ho to `false` return karta hai aur kuch call nahi karta. Stop ke baad host phir start ho sakta hai.

Program ke paas apne do plug-in hain, `Door` (start aur stop) aur `Mirror` (save), aur wo poochta hai ki tumhare plug-ins ke paas kaun se hooks hain. Khaali hook bhi gina jaata hai. JavaScript mein plug-in ke paas hook tab hai jab uske paas wo method hai. `FullPlugin` ko tum hata sakte ho.

Python mein hooks `on_start`, `on_save` aur `on_stop` hain.
