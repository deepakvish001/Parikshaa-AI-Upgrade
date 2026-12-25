Mess mein kuch serving counters hain. `n` orders mein se har ek ek counter ka naam aur usme serve hui dishes batata hai. Kisi order mein **koi dish nahi** bhi ho sakti (student ne sirf seat book ki).

**`static List<String> counterReport(List<Order> orders)` likho**, jahan `Order` `record Order(String counter, List<String> dishes)` hai. Jis counter par kam se kam ek order hai uski ek line return karo, counter ke alphabetical order mein:

`counter orders plates menu`

`orders` us counter ke orders ki ginti hai, `plates` wahan serve hui dishes ki ginti hai (repeat bhi gine jaate hain), aur `menu` wahan serve hui **alag alag** dishes hain, alphabetical order mein aur commas se judi. Agar counter ne koi dish serve nahi ki, to `menu` `-` hai.
