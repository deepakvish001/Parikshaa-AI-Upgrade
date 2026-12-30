**Write a class `Sticky` that gives each customer of a saree shop's site a fixed server for the cart, and reports whose cart must move when a server goes down or comes up.**

A cart lives in the memory of one server, so few should move. The function `score(user, server)` is given to you. **At every moment, a user's server is the one that has the highest score with this user, among the servers that are up.** On equal scores, the server name that is smaller in Python (`"s13" < "s30"`) wins. When no server is up, the user's server is `None`.

The program makes one `Sticky()`. At the start no server is up and no user is known.

- `visit(user)` returns the user's server, or `None`. From the first visit on, the user is **known**, also when the answer was `None`.
- `up(server)`: this server is up from now on. It may be new or one that was down.
- `down(server)`: this server is not up any more.

`up` and `down` return a list of the **known** users whose server is another one after the call than before it; from `None` to a server, or from a server to `None`, counts too. The list is in the order of the users' **first visits**. When nobody moves, return `[]`. An `up` for a server that is up, or a `down` for one that is not up, changes nothing and returns `[]`.

**In Java, C++ and JavaScript.**

- For `None`, `visit` returns `null` in Java and JavaScript, `nullopt` in C++ (it returns an `optional<string>`).
- `up` and `down` return a `List<String>` in Java, a `vector<string>` in C++ and an array in JavaScript.
- The smaller name is the one that comes first in order: by `compareTo` in Java, by `<` in C++ and JavaScript.
- In Java, `score` is a static method of `Sticky`: call `score(user, server)`.
