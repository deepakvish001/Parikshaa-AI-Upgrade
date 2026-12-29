Warden ki har visit par batao ki us minute kaunsi waiting complaint sabse urgent hai.

Register me `q` lines time order me hain, har ek `t u g`.

- `u > 0` ho to minute `t` par urgency `u` wali **nayi complaint** likhi jaati hai. Complaints likhne ke order me `1, 2, 3, ...` numbered hain.
- `u = 0` ho to warden minute `t` par aata hai aur **ek complaint solve karta hai**, jo register se hat jaati hai.

`g = 1` wali complaint ki urgency likhne ke baad **har minute 1 badhti** hai. `g = 0` wali ki wahi rehti hai.

Warden **us minute** sabse badi urgency wali complaint leta hai; barabar hon to sabse chhota number.

**Har visit par solve hui complaint ka number order me lautao, ya koi waiting na ho to `-1`.**

Function `attend(q, t, u, g)` likho.
