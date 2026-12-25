Ek bus depot delay ke alerts bhejta hai. Har subscriber ek tarah ka channel use karta hai.

**Abstract class `Channel`, uski subclasses aur `unique_ptr<Channel> makeChannel(const string& kind, const string& name)` likho.** `Channel` mein ek pure virtual function hai, `bool send(const string& msg, string& line)`. Kuch deliver ho to wo `true` return karta hai aur `line` bharta hai, warna `false`.

- kind `sms`: line `SMS name: text` hai, jahan `text` message ke pehle 12 characters hain (chhota ho to poora).
- kind `app`: line `APP name #k: msg` hai, jahan `k` **is subscriber** ko mile alerts ginta hai, 1 se.
- kind `speaker`: wo tabhi bolta hai jab message `!` se **shuru** ho. Line `SPEAKER name: MSG` hai, pehle `!` ke bina, chhote letters capital bana kar.

Program channels ko ek vector mein rakhta hai aur `send` base class se bulata hai.
