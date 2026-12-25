Festival office volunteers ka register rakhta hai. Har record ek tuple `(name, team, hours)` hai. Office chahta hai ki har purana panna waisa hi rahe, isliye sudhaar ek **nayi copy** par hota hai.

**Function `add_hours(register, team, extra)` likho.** Wo nayi list return karta hai jisme wahi records wahi order mein hain, bas `team` ke har record mein `extra` ghante zyada hain. Result ka har record teen items ka tuple hona chahiye. Jo list `register` tumhe mili hai wo **badalni nahi chahiye**.

Program sudhaar ek ke baad ek lagata hai, har ek pichhli copy par. Har ek ke baad wo purani aur nayi list compare karta hai. Koi record tuple na ho to `not a tuple` print karke ruk jaata hai.
