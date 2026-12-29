**Base class `Dispatch`, uski subclasses `RoadDispatch`, `WaterDispatch` aur `AirDispatch`, aur unke carriers `Truck`, `Boat` aur `Plane` likho.** Relief store saamaan hamesha ek hi steps mein bhejta hai; sirf carrier alag hota hai.

`Carrier` interface diya hua hai:

- `capacity()`: ek trip par zyada se zyada kitne kg
- `load(kg)`: `kg` saamaan chadhata hai
- `travel(km)`: trip karta hai aur uska kharcha rupaye mein return karta hai
- `unload()`: sab kuch utaar deta hai

Carriers, sab bina constructor arguments ke:

- `Truck`: capacity `1000`, ek trip mein har km ke `20` lagte hain.
- `Boat`: capacity `3000`, ek trip ke `300` aur har km ke `8` lagte hain.
- `Plane`: capacity `400`, ek trip mein har km ke `15` aur chadhe hue har kg ke `2` lagte hain.

`Dispatch` mein ye hain:

- `createCarrier()`: naya carrier return karta hai. `Dispatch` ise khula chhodta hai; har subclass apna banati hai: road `Truck`, water `Boat`, air `Plane`.
- `send(kg, km)`: ek order. `kg` `0` ho to `-1` deta hai, carrier nahi banata aur kuch nahi badalta. Warna `createCarrier()` ko **ek baar** call karta hai, phir `load`, `travel`, `unload` dohrata hai jab tak saara saamaan pahunch na jaaye. Har trip mein jitna aa sake utna jaata hai, aur aakhri mein bacha hua. Saare trips ka kharcha aur order ke kaagaz ke `50` milakar return karta hai.
- `orders()`: kitne orders bheje gaye, mana kiye hue chhodkar.
- `spent()`: unke liye `send` ne jo diya uska jod.

Program ki apni ek subclass hai, `DroneDispatch`. Uska carrier har call ko kram mein likhta hai.

Python mein method `create_carrier` hai.
