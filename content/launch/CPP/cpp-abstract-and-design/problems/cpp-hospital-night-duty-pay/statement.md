A hospital pays its people after a night. The classes are written for you: `Person` is the base; `Nurse` (`nights`), `Doctor` (`patients`) and `Visitor` are persons; `Surgeon` is a `Doctor` with `operations`. `OnCall` is a separate interface with `calls`. Some nurses, doctors and surgeons are **also** `OnCall`.

**Write `long long payFor(const Person& p)`** with `dynamic_cast`.

- A nurse gets 700 for each night.
- A doctor gets 300 for each patient.
- A surgeon gets the doctor's pay **and** 9000 for each operation.
- Anyone who is `OnCall` gets 400 more for each call.
- A visitor gets 0.

`Person` has no member that tells the type, and you cannot change the classes.
