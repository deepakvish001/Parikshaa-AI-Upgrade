Ravi ka purana phone zyada se zyada `limit` apps khule rakh sakta hai. Apps is kram me khade hain ki Ravi ne unhe aakhri baar kab dekha.

- `openApp(app)`: Ravi app dekhta hai, to wo sabse recent ban jaata hai. Agar wo khula nahi tha aur ab phone me `limit` se zyada apps khule hain, to phone wo app band karta hai jise **sabse pehle** dekha gaya tha. Band hue app ka number lautao, ya kuch band na ho to `-1`.
- `closeApp(app)`: Ravi app ko swipe karke hata deta hai. Wo khula tha to `1` lautao, warna `0`. Baaki apps ka kram wahi rehta hai.
- `previousApp()`: **doosra sabse recent** khula app lautao (jo switch button dikhata), ya do se kam apps khule ho to `-1`. Isse kram nahi badalta.

**Class `OpenApps` likho**, constructor `OpenApps(limit)` aur ye teen methods ke saath, har ek O(1) average time me. Python aur C me naam `open_app`, `close_app` aur `previous_app` hain (C me `apps_new` bhi).
