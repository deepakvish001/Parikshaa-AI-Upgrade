At admission time some parents hand in the form twice, with another phone number or with the name typed in other capital letters.

**Write the class `Form`** with `Form(name, cls, phone)` and attributes of the same names.

Two forms are **equal** when they have the same `cls` and the same `name`, where small and capital letters count as the same. The `phone` does not matter. A `Form` is never equal to a value that is not a `Form`.

The program around the class compares forms with `==` and `!=`, counts and finds forms with the list methods `count` and `index`, promotes a child by raising `cls`, and compares a form with a plain tuple.
