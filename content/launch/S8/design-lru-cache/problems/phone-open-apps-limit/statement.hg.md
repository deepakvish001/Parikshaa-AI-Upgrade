Last use ke order me khule apps ki list design karo, jo zyada ho jaane par sabse purana band kare.

Zyada se zyada `limit` apps khule rehte hain, aakhri baar dekhne ke order me.

- `openApp(app)`: app dekha gaya, to wo sabse recent ban jaata hai. Wo khula nahi tha aur ab `limit` se zyada apps khule hain, to jise **sabse pehle** dekha tha use band karo. Band hue app ka number lautao, ya kuch band na ho to `-1`.
- `closeApp(app)`: app ko swipe karke hataya jaata hai. Wo khula tha to `1` lautao, warna `0`. Baaki order wahi rehta hai.
- `previousApp()`: **doosra sabse recent** khula app lautao, ya do se kam apps khule ho to `-1`. Isse order nahi badalta.

**Class `OpenApps` likho**, constructor `OpenApps(limit)` aur ye teen methods ke saath, har ek O(1) average time me. Python aur C me naam `open_app`, `close_app` aur `previous_app` hain (C me `apps_new` bhi).
