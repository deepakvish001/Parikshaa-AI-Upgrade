Jo model token limit par ruk jaata hai, usse poora letter lo: use aage likhne ko kaho, tukde jodo, aur token budget ke andar raho.

Airline ka assistant khoye bag ke claim letters likhta hai, aur ek letter shabd ke andar hi ruk gaya. Aage likhne ko kaho to model aksar aakhri shabd dohraata hai, aur tokens ke paise lagte hain.

**`write_letter(model, per_call, room)` likho.** `model.go_on(so_far, limit)` agla tukda deta hai: `{"text": ..., "stop": ..., "used": ...}`.

- `so_far`: ab tak ka letter, shuru mein khaali.
- `limit`: ye call zyada se zyada itne tokens le sakti hai, kam se kam 1.
- `stop`: letter poora ho gaya to `"end"`, kat gaya to `"length"`.
- `used`: is call mein kitne tokens lage.

Rules:

1. Har call ko limit `per_call` do, par `room` mein jitna bacha hai usse zyada kabhi nahi. Wo poore letter ke tokens hain.
2. **Jodna:** **8 ya zyada characters** ka sabse lamba text dhoondho jo ab tak ke letter ka ant bhi ho aur naye tukde ki shuruaat bhi, aur use tukde se hata do. Aur kuch mat badlo: isse chhota match sanyog hai, aur tukda shabd ke beech se ya space se shuru ho sakta hai.
3. Stop `"end"` ke baad letter ko `"whole": True` ke saath return karo.
4. Stop `"length"` ke baad aage badho. Par tukde ne letter mein **kuch nahi** joda, ya tokens khatam ho gaye, to `"whole": False` ke saath ruko.
5. Jo letter poora nahi hai use uske aakhri `.`, `!` ya `?` ke baad kaato. Ek bhi na ho to text khaali hai.

**Return karo** `{"text": ..., "whole": ...}`.
