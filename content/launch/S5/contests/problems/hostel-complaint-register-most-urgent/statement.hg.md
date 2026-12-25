Hostel me ek complaint register hai. Iski `q` lines usi kram me hain jisme cheezein hui, aur har line `t u g` hai.

- Agar `u > 0` hai, to minute `t` par urgency `u` wali ek **nayi complaint** likhi jaati hai. Complaints ko likhne ke kram me `1, 2, 3, ...` number milta hai.
- Agar `u = 0` hai, to warden minute `t` par aata hai aur **ek complaint solve karta hai**. Wo complaint register se hamesha ke liye hat jaati hai.

`g = 1` wali complaint bigadti jaati hai, jaise tapakta hua nal: likhe jaane ke baad uski urgency **har minute 1 badhti hai**. `g = 0` wali complaint, jaise tooti kursi, ki urgency wahi rehti hai.

Warden hamesha wo complaint leta hai jiski **us minute ki** urgency sabse badi ho. Barabar walon me sabse chhota number leta hai.

**Har visit ke liye batao ki wo kis number ki complaint solve karta hai, ya `-1` agar koi complaint baaki nahi.**

Function `attend(q, t, u, g)` likho jo ye numbers visits ke kram me lautaye.
