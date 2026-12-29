**Write the class `AppConfig`, of which the whole app has exactly one object**, so that every desk sees the same settings.

- `AppConfig.getInstance()` is a static method. It returns the one config object. The first call makes it, without any settings. **Every later call returns that same object**, with its settings untouched.
- `set(key, value)` stores a setting. If the key already has a value, the new value takes its place.
- `get(key)` returns the value of the key, or the word `none` when the key was never set.
- `count()` returns how many different keys have a value.

Keys and values are words.

The program around your class has several desks. A desk calls `getInstance()` once, when it is first used, and keeps the object it got. So a setting made at one desk must show at every other desk, also at those that asked long before. The program also checks that two desks really hold one and the same object, not two objects that look alike.

The program never calls the constructor. Make it private where your language can do that.

In Python the static method is `get_instance`.
