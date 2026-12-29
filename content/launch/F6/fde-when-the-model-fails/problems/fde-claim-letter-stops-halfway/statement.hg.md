Khoye hue bag ke liye assistant ek claim letter likhta hai jisme passenger sign karta hai. Dr Iyer ne apne bag ki chaalis cheezein likhvayi, aur letter "one silver tea str" par khatam ho gaya. Model fail nahi hua tha: uski token limit aa gayi thi. Use aage likhne ko keh sakte hain, par tab do nayi dikkatein aati hain. Model aksar aakhri shabd dobara bolta hai, aur har token ke paise koi deta hai.

**`write_letter(model, per_call, room)` likho.** `{"text": ..., "whole": ...}` return karo.

`model.go_on(so_far, limit)` letter ka agla tukda deta hai: `{"text": ..., "stop": ..., "used": ...}`. `so_far` ab tak ka letter hai (pehle khaali text), aur `limit` wo zyada se zyada tokens hain jo ye call le sakti hai, kam se kam 1. `stop` `"end"` hai jab letter poora ho gaya, ya `"length"` jab wo kat gaya. `used` batata hai kitne tokens lage.

- Har call ko limit `per_call` do, par `room` mein jitna bacha hai usse zyada kabhi nahi. Wo poore letter ke tokens hain.
- **Tukda letter se aise jodo:** sabse lamba text dhoondho jisme **8 ya zyada characters** hon aur jo ab tak ke letter ka ant bhi ho aur naye tukde ki shuruaat bhi, aur use tukde se hata do. Isse chhota kuch mile to wo sanyog hai, use rehne do. Aur kuch mat badlo: tukda shabd ke beech se ya space se shuru ho sakta hai.
- Stop `"end"` wale tukde ke baad: letter ko `"whole": True` ke saath return karo.
- Stop `"length"` wale tukde ke baad: aage badho, jab tak tukde ne letter mein **kuch nahi** joda ya tokens khatam nahi hue. Aisa ho to `"whole": False` ke saath ruko.

Jo letter poora nahi hai wo sentence ke beech mein khatam nahi hona chahiye. Use uske aakhri `.`, `!` ya `?` ke baad kaato. Ek bhi na ho to khaali text return karo.
